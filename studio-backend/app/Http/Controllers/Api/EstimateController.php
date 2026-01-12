<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class EstimateController extends BaseController
{
    /**
     * Calculate interior design estimate
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function calculate(Request $request): JsonResponse
    {
        try {
            // Validate request data
            $validatedData = $request->validate([
                'property_type' => 'required|string|in:home,office,restaurant',
                'size' => 'required|numeric|min:100|max:10000',
                'rooms' => 'required|array',
                'rooms.*' => 'string|in:Living Room,Kitchen,Bedroom,Bathroom,Dining Room,Foyer & Lobby,Family Living',
                'package' => 'required|string|in:standard,premium,luxury'
            ]);

            // Exact pricing data from homepage.html
            $pricingData = [
                'sqft_options' => [
                    '1000-1200' => ['name' => '1000 - 1200 sft', 'price_multiplier' => 1],
                    '1200-1500' => ['name' => '1200 - 1500 sft', 'price_multiplier' => 1.2],
                    '1500-1800' => ['name' => '1500 - 1800 sft', 'price_multiplier' => 1.4],
                    '1800-2200' => ['name' => '1800 - 2200 sft', 'price_multiplier' => 1.6],
                    '2200-2600' => ['name' => '2200 - 2600 sft', 'price_multiplier' => 1.8],
                    '2600-3000' => ['name' => '2600 - 3000 sft', 'price_multiplier' => 2],
                    '3000+' => ['name' => 'Above 3000 sft', 'price_multiplier' => 2.2]
                ],
                'rooms' => [
                    'Living Room' => [
                        'Wooden Ceiling with Lighting' => 40000,
                        'TV Unit' => 50000,
                        'Folding/Sliding Door' => 100000,
                        'Showpices Unit' => 25000,
                        'Wall Panelling' => 25000,
                        'Wall Paint' => 15000
                    ],
                    'Kitchen' => [
                        'Kitchen Cabinet' => 140000,
                        'Kitchen Accessories' => 40000
                    ],
                    'Bedroom' => [
                        'Wooden Ceiling with Lighting' => 40000,
                        'Wall Cabinet with Dressing' => 90000,
                        'Study Unit' => 25000,
                        'Bed Head Panel' => 30000,
                        'Wall Paint' => 10000,
                        'Skim Paint/Wall Paper' => 20000
                    ],
                    'Bathroom' => [
                        'Basin Cabinet with Mirror' => 25000,
                        'Shower Enclosure' => 30000
                    ],
                    'Dining Room' => [
                        'Wooden Ceiling with Lighting' => 40000,
                        'Dinner Wagon' => 100000,
                        'Wall Panelling' => 30000,
                        'Skim Paint/Wall Paper' => 20000,
                        'Basin Unit Cabinet' => 30000,
                        'Wall Paint' => 15000
                    ],
                    'Foyer & Lobby' => [
                        'Wooden Ceiling with Lighting' => 20000,
                        'Shoe Rack with Showpieces Unit' => 40000,
                        'Wall Panelling' => 20000,
                        'Wall Paint' => 10000
                    ],
                    'Family Living' => [
                        'Wooden Ceiling with Lighting' => 25000,
                        'TV Unit' => 30000,
                        'Wall Panelling' => 25000,
                        'Raised Wooden Floor' => 40000,
                        'Wall Paint' => 10000
                    ]
                ],
                'packages' => [
                    'standard' => [
                        'name' => 'Standard',
                        'price_modifier' => 1,
                        'description' => 'A range of essential home interior solutions that\'s perfect for all your needs.'
                    ],
                    'premium' => [
                        'name' => 'Superio',
                        'price_modifier' => 1.2,
                        'description' => 'Superior home interior solutions that will take your interiors to the next level.'
                    ],
                    'luxury' => [
                        'name' => 'Signature',
                        'price_modifier' => 1.5,
                        'description' => 'Super premium solutions that will take your home to the premium level.'
                    ]
                ]
            ];

            // Base pricing for different property types
            $basePrices = [
                'home' => 100000,
                'office' => 150000,
                'restaurant' => 200000
            ];

            // Get base price based on property type
            $basePrice = $basePrices[$validatedData['property_type']] ?? 100000;

            // Calculate size multiplier
            $size = $validatedData['size'];
            $sizeMultiplier = 1;

            if ($size >= 1000 && $size < 1200) {
                $sizeMultiplier = 1;
            } elseif ($size >= 1200 && $size < 1500) {
                $sizeMultiplier = 1.2;
            } elseif ($size >= 1500 && $size < 1800) {
                $sizeMultiplier = 1.4;
            } elseif ($size >= 1800 && $size < 2200) {
                $sizeMultiplier = 1.6;
            } elseif ($size >= 2200 && $size < 2600) {
                $sizeMultiplier = 1.8;
            } elseif ($size >= 2600 && $size < 3000) {
                $sizeMultiplier = 2;
            } elseif ($size >= 3000) {
                $sizeMultiplier = 2.2;
            }

            // Calculate room costs
            $roomCost = 0;
            // For simplicity, we'll use average cost per room type from the features
            foreach ($validatedData['rooms'] as $room) {
                if (isset($pricingData['rooms'][$room])) {
                    // Calculate average cost of features for this room
                    $features = array_values($pricingData['rooms'][$room]);
                    if (count($features) > 0) {
                        $averageFeatureCost = array_sum($features) / count($features);
                        $roomCost += $averageFeatureCost;
                    }
                }
            }

            // Get package modifier
            $packageModifier = $pricingData['packages'][$validatedData['package']]['price_modifier'] ?? 1;

            // Calculate final estimate
            // Formula: (Base price + (Size factor * 1000)) + Room costs * Package modifier
            $estimate = (($basePrice + ($size * 100)) + $roomCost) * $packageModifier;

            return $this->sendResponse([
                'estimate' => round($estimate),
                'currency' => 'BDT',
                'details' => [
                    'base_price' => $basePrice,
                    'size' => $size,
                    'size_multiplier' => $sizeMultiplier,
                    'room_count' => count($validatedData['rooms']),
                    'package' => $pricingData['packages'][$validatedData['package']]['name'],
                    'package_modifier' => $packageModifier
                ]
            ], 'Estimate calculated successfully');
        } catch (\Exception $e) {
            return $this->sendError('Failed to calculate estimate: ' . $e->getMessage());
        }
    }
}