<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\TeamMember;

class TeamMemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $member1 = TeamMember::where('name', 'Alexandra Morgan')->first();
        if (!$member1) {
            TeamMember::create([
                'name' => 'Alexandra Morgan',
                'role' => 'Founder & Creative Director',
                'bio' => 'With over 15 years of experience, Alexandra leads our creative vision and ensures every project exceeds expectations.',
                'image' => null,
                'order' => 1,
            ]);
        }

        $member2 = TeamMember::where('name', 'James Richardson')->first();
        if (!$member2) {
            TeamMember::create([
                'name' => 'James Richardson',
                'role' => 'Lead Designer',
                'bio' => 'James brings innovative ideas and meticulous attention to detail to every residential project.',
                'image' => null,
                'order' => 2,
            ]);
        }

        $member3 = TeamMember::where('name', 'Sophia Chen')->first();
        if (!$member3) {
            TeamMember::create([
                'name' => 'Sophia Chen',
                'role' => 'Commercial Design Director',
                'bio' => 'Sophia specializes in creating inspiring workspaces that enhance productivity and brand identity.',
                'image' => null,
                'order' => 3,
            ]);
        }
    }
}
