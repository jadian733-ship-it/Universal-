## UNIVERSAL — Prologue: The Missing Twenty-Five Minutes

label start:
    jump prologue_start

label prologue_start:
    scene bg cg_crash with fade
    show elena worried at right_slot

    narrator "Rain hits glass somewhere that shouldn't have rain. Thirty thousand feet up, stars are supposed to stay still—not drown behind violet lightning."

    elena_s "Hey—stop looking at the wing! Listen to me. If you wake up out there, do NOT trust the manifest. Keep the watch. Keep the stub!" with screen_shake

    elena_w "Promise me… please."

    scene bg hospital_room with Dissolve(0.6)
    hide elena

    thought "Ugh… my head feels like somebody parked a lawnmower inside my skull."

    show olivia worried at center_slot, lean_in
    olivia_w "Wait… hey. Hey, you're actually awake. Don't move yet, okay? I'll grab the nurse—actually no, sit right there, you look ridiculous."

    show olivia smiling at center_slot
    mc "Whoa… good morning to you too. If I look this bad, you should've seen the thunderstorm I just fought in my sleep."

    python:
        chosen = renpy.input("What name should I keep on your wristband?", default="Noah", length=22).strip()
        if chosen:
            player_name = chosen

    thought "[player_name]. Yeah… [player_name]. Saying it out loud actually feels like clicking a lock open."

    show olivia sad at center_slot
    olivia "Haaah… you scared the life out of me, [player_name]. Five whole days of just beeping monitors. Do you know how hard it is to keep Ethan's jokes going by myself?"

    mc "Wait—Ethan. Where is he? He was right beside me on that flight, right?"

    show olivia nervous at center_slot, nervous_shake
    doctor "That's… actually the strange part. Mr. Cole was admitted two doors down Tuesday night. By sunrise Wednesday, someone signed him out with a courier waiver."

    menu:
        "Wait—who the hell signs a discharge at sunrise?":
            $ adjust_bond("ethan", aff=6, tru=8)
            $ adjust_bond("olivia", aff=4)
            $ flags.append("pressed_doctor")
            doctor "Nobody from family services, that's for sure. Oh—the night nurse found this slipped behind his tray."
        "Sounds like Ethan. Even skips out on free hospital pudding.":
            $ adjust_bond("olivia", aff=6, chem=5)
            $ adjust_bond("ethan", aff=4)
            show olivia smiling at center_slot
            olivia "Ugh, don't even start—you two share one single brain cell. Though… the nurse did leave something of his behind."

    $ clues.append("stopped_watch")
    $ play_interaction("Silver Wristwatch", "#7dd3fc", [
        "A silver strap slides across the tray.",
        "Your fingers reach slowly forward.",
        "Cool metal touches your palm.",
        "Cracked glass catches the morning light.",
        "Stopped dead at 11:42 PM.",
    ])

    thought "Ethan's grandfather's watch… stopped dead at 11:42 PM. Wait—the news said Flight 409 went down at 12:07 AM. What happened in those twenty-five minutes?"

    show olivia worried at center_slot, lean_in
    olivia "Hey—you went pale again. Talk to me, okay? You've always been terrible at pretending nothing's wrong."

    menu:
        "Show her the stopped watch right away":
            $ adjust_bond("olivia", aff=8, tru=12)
            $ flags.append("shared_watch_olivia")
            show olivia surprised at center_slot
            olivia "Wait… eleven forty-two? That doesn't line up with anything on the news! Maybe Daniel knows something."
        "Reach for her hand—tell her you're glad she's here":
            $ adjust_bond("olivia", aff=10, tru=6, chem=12)
            $ play_interaction("Closer", "#34d399", [
                "A quiet breath between you.",
                "Fingers hesitate an inch apart.",
                "Her knuckles brush yours gently.",
                "Hands lock softly together.",
                "Neither of you lets go.",
            ])
            show olivia blushing at center_slot
            olivia "O-oh… hey. Don't just grab someone's hand with that stupid soft look after scaring them half to death, idiot."

    scene bg family_home with fade
    show olivia angry at left_slot
    show daniel serious at right_slot
    $ play_interaction("Threshold", "#fbbf24", [
        "Hand rests on the cold brass latch.",
        "The bolt clicks back softly.",
        "Hinges exhale as light spills inside.",
        "Shadows stretch across the floor.",
        "Someone is waiting on the other side.",
    ])

    daniel "You heard my text. Keys on the counter. The estate lawyer called twice—if you stay here, they drag Dad's old hangar name right into the inquiry."
    olivia_s "Daniel! Stop acting like a brick wall for two seconds! He just walked out of a hospital!" with screen_shake
    daniel_w "I'm not letting Meridian bury Dad's name—or our house—over Flight 409."

    menu:
        "Look me in the eye and tell me what you're hiding, Daniel.":
            $ adjust_bond("daniel", aff=-5, tru=-4)
            $ adjust_bond("olivia", aff=6)
            daniel "Stop digging before you bury yourself, [player_name]."
        "Relax. I'm not staying where I'm not wanted.":
            $ adjust_bond("daniel", aff=10, tru=10)
            daniel "Good. Then keep your head down and forget that damn plane."

    scene bg street_twilight with dissolve
    show olivia smiling at center_slot
    olivia "Ugh, come on. Forget him—you're moving into my place on Harbor Terrace. Oh… uh. One tiny catch."
    thought "Whenever Olivia says tiny catch, somebody usually ends up paying bail."
    show olivia laughing at center_slot
    olivia "I share the house with four other girls. Congrats, [player_name]. Try not to pass out in the hallway."

    jump chapter1_start
