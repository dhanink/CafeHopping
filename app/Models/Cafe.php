<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cafe extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'area', 'kelurahan', 'rating', 'price',
        'vibes', 'emoji', 'c1', 'c2', 'open', 'close',
        'menu', 'lat', 'lng',
    ];

    protected $casts = [
        'vibes'  => 'array',
        'rating' => 'float',
        'lat'    => 'float',
        'lng'    => 'float',
    ];
}