## UNIVERSAL — Chapter 1: Five Keys, One Roof

label chapter1_start:
    scene bg olivia_living with fade
    show olivia embarrassed at left_slot
    show chloe surprised at right_slot

    narrator "214 Harbor Terrace smells like cinnamon toast, acrylic paint, and absolute chaos waiting to happen."
    chloe_s "STOP everything! Broadcast Club emergency! Olivia Hayes just smuggled an actual boy past the sacred throw pillows!"

    show madison annoyed at left_slot
    madison "Oh, relax, Chloe. He looks like he lost a fistfight with a carry-on bag. Wipe your shoes, stray—I literally just mopped that wood."

    show amelia happy at center_slot
    amelia "Wait—new roommate?! I'm flipping victory pancakes! Any allergies? Strawberries, glitter, mild smoke alarms?"

    show sophie neutral at center_slot
    show olivia smiling at left_slot
    sophie "Statistically, low-maintenance guests leave damp towels on the banister by Thursday. I'm Sophie. Keep volume under sixty decibels past eleven."

    thought "Okay… five girls, one spare attic room, and a bathroom schedule color-coded like an airport departure board."

    show chloe smiling at center_slot, lean_in
    show olivia jealous at left_slot
    chloe "You've been staring at me for a while… something on my face?"

    menu:
        "Just admiring the view.":
            $ adjust_bond("chloe", aff=12, chem=18)
            $ adjust_bond("olivia", aff=-2)
            show chloe flustered at center_slot
            chloe "H-hey! Wait—you can't just drop a line like that right after moving in! Olivia, your harmless friend is dangerous!"
        "You've got something right on your cheek.":
            $ adjust_bond("chloe", aff=10, chem=12)
            show chloe blushing at center_slot
            chloe "Wait—pancake flour?! Ugh, thanks for actually telling me instead of snapping a photo."
        "I was wondering when you'd notice.":
            $ adjust_bond("chloe", aff=14, chem=16)
            $ adjust_bond("madison", aff=4)
            show chloe smiling at center_slot
            chloe "Ooh, smooth. Dangerous, a little cocky—ten points better than the cactus Madison named last month."
        "Never mind.":
            $ adjust_bond("olivia", aff=6, tru=5)
            $ adjust_bond("sophie", aff=6)
            show chloe confused at center_slot
            chloe "Awww, playing mysterious already? Fine, I'll crack your poker face before Sunday."

    show screen living_room_hotspots
    narrator "Take a quick look around the living room—tap any highlighted object, or continue upstairs."
    hide screen living_room_hotspots

    scene bg olivia_living with dissolve
    show sophie serious at center_slot
    sophie_w "Sorry to bother you late. I pulled this out of your jacket pocket before Amelia tossed it into the wash. Do you know whose seat was next to yours?"

    $ clues.append("boarding_stub_14cd")
    $ play_interaction("Closer Look", "#d8e0eb", [
        "Pulled gently from the coat lining.",
        "Paper creases under bright light.",
        "Ink marks catch your eye at the edge.",
        "Row 14C sits beside a blank space.",
        "Someone scratched a warning in blue.",
    ])

    sophie "I checked the airline's public manifest an hour ago. Ethan Cole isn't in 14D. Nobody is. Row 14D is completely blank."

    menu:
        "Help me look into this tomorrow, Sophie.":
            $ adjust_bond("sophie", aff=12, tru=14)
            show sophie smiling at center_slot
            sophie "Finally—someone who reads footnotes. Library annex after fourth period."
        "You're honestly kinda scary when you're this sharp.":
            $ adjust_bond("sophie", aff=10, tru=8, chem=14)
            show sophie shy at center_slot
            sophie "I—that wasn't a compliment about my deductions, was it. Goodnight, [player_name]."

    scene bg school_campus with fade
    show olivia surprised at left_slot
    show madison serious at right_slot
    madison "Hey—stop zoning out. Somebody slid a diner postcard inside your locker. Zero stamp."
    thought "Three crooked words on the back: BOOTH FOUR. TONIGHT. Only one idiot on this coast writes like that."
    olivia_w "Ethan…"

    jump chapter2_start
