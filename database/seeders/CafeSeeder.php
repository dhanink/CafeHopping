<?php

namespace Database\Seeders;

use App\Models\Cafe;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class CafeSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('data/cafes.json');

        if (! File::exists($path)) {
            $this->command->error("File cafes.json tidak ditemukan di: {$path}");
            return;
        }

        $cafes = json_decode(File::get($path), true);

        $areaToKecamatan = [
            'Pekanbaru' => 'Pekanbaru Kota', 'Pekanbaru Kota' => 'Pekanbaru Kota',
            'Delima' => 'Pekanbaru Kota', 'Sudirman' => 'Pekanbaru Kota',
            'Ujung Sudirman' => 'Pekanbaru Kota', 'Kota Baru' => 'Pekanbaru Kota',
            'Pasar Bawah' => 'Pekanbaru Kota', 'Cemara' => 'Pekanbaru Kota',
            'Tepian Sungai Siak' => 'Pekanbaru Kota',
            'Sukajadi' => 'Sukajadi', 'Kampung Melayu' => 'Sukajadi',
            'Tampan' => 'Tampan', 'Panam' => 'Tampan', 'Arengka' => 'Tampan',
            'Arengka II' => 'Tampan', 'S. Parman' => 'Tampan',
            'Soekarno-Hatta' => 'Tampan', 'Soekarno Hatta' => 'Tampan',
            'SKA Mall' => 'Tampan', 'Tuah Karya' => 'Tampan', 'Simpang Baru' => 'Tampan',
            'Marpoyan' => 'Marpoyan Damai', 'Marpoyan Damai' => 'Marpoyan Damai',
            'Wonorejo' => 'Marpoyan Damai', 'Arifin Ahmad' => 'Marpoyan Damai',
            'Beringin' => 'Marpoyan Damai', 'Gobah' => 'Marpoyan Damai',
            'Bukit Raya' => 'Bukit Raya', 'Simpang Tiga' => 'Bukit Raya',
            'Tengku Bey' => 'Bukit Raya',
            'Lima Puluh' => 'Lima Puluh', 'Sekip' => 'Lima Puluh',
            'Labuh Baru' => 'Payung Sekaki', 'Paus' => 'Payung Sekaki',
            'Simpang Empat' => 'Payung Sekaki',
            'Rumbai' => 'Rumbai', 'Mustika' => 'Rumbai',
            'Rumbai Pesisir' => 'Rumbai Barat',
            'Sail' => 'Sail', 'Jl. Durian' => 'Senapelan',
            'Tenayan Raya' => 'Tenayan Raya',
        ];

        Cafe::truncate();

        foreach ($cafes as $data) {
            $kelurahan = $data['area'];
            $kecamatan = $areaToKecamatan[$kelurahan] ?? $kelurahan;

            Cafe::create([
                'name'      => $data['name'],
                'area'      => $kecamatan,
                'kelurahan' => $kelurahan,
                'rating'    => $data['rating'],
                'price'     => $data['price'],
                'vibes'     => $data['vibes'],
                'emoji'     => $data['emoji'],
                'c1'        => $data['c1'],
                'c2'        => $data['c2'],
                'open'      => $data['open'],
                'close'     => $data['close'],
                'menu'      => $data['menu'],
                'lat'       => $data['lat'] ?? null,
                'lng'       => $data['lng'] ?? null,
            ]);
        }

        $this->command->info('Berhasil seed ' . count($cafes) . ' cafe.');
    }
}