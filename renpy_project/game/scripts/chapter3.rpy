## UNIVERSAL — Chapter 3: Cracks in the Glass

label chapter3_start:
    scene bg olivia_kitchen with fade
    show olivia worried at left_slot
    show madison annoyed at right_slot

    narrator "Morning light spills across the Harbor Terrace kitchen table. Nobody touches the toast."
    madison "So Ethan climbs out of a ghost story like a drenched raccoon, and Olivia's brother signed the mystery crate on your plane?"
    show chloe laughing at left_slot
    show amelia smiling at right_slot
    chloe "Real talk—this beats every thriller I binged all winter."
    show olivia worried at center_slot
    olivia "Daniel's blunt and maddening, I know. But he wouldn't put strangers on a bad flight on purpose."

    menu:
        "Walk up to the school rooftop with Olivia":
            $ adjust_bond("olivia", aff=16, tru=12, chem=10)
            scene bg school_rooftop with dissolve
            show olivia shy at center_slot, lean_in
            olivia "Promise me you'll tell me before doing anything reckless?"
            menu:
                "Brush her hair back and kiss her forehead":
                    $ adjust_bond("olivia", aff=14, tru=10, chem=20)
                    $ play_interaction("Quiet Promise", "#34d399", [
                        "Both of you stop talking at once.",
                        "Her shoulders drop, trusting the moment.",
                        "You lean in slow enough for her to smile.",
                        "A gentle kiss brushes her forehead.",
                        "She blinks up, cheeks burning crimson.",
                    ])
                    show olivia blushing at center_slot
                    olivia "W-wait… [player_name]… you can't just do that while my heart is already racing."
                "Take her hand softly":
                    $ adjust_bond("olivia", aff=10, tru=12, chem=10)
                    show olivia smiling at center_slot
                    olivia "Your hands are warmer than mine. Okay… I'll hold you to that promise."
        "Join Madison and Chloe on the twilight walk":
            $ adjust_bond("madison", aff=14, tru=8, chem=10)
            $ adjust_bond("chloe", aff=12, tru=8, chem=8)
            scene bg street_twilight with dissolve
            show madison smiling at left_slot
            show chloe happy at right_slot
            menu:
                "Thank Madison with a quick kiss on the cheek":
                    $ adjust_bond("madison", aff=14, chem=18)
                    $ play_interaction("A Little Too Close", "#fbbf24", [
                        "She tilts her head, daring you.",
                        "Heart beats louder than the street.",
                        "You lean in fast before losing nerve.",
                        "Soft warmth lands on her cheek.",
                        "Instant silence. Bright blush.",
                    ])
                    show madison flustered at left_slot
                    madison "Wh—hey! Idiot! Warn a girl before pulling something like that!"
                "Tell Chloe she looks cute plotting a broadcast heist":
                    $ adjust_bond("chloe", aff=14, chem=16)
                    show chloe blushing at right_slot
                    chloe "E-excuse me, sir?! My cheeks were NOT supposed to heat up in public!"
        "Help Sophie and Amelia cross-check the crate codes":
            $ adjust_bond("sophie", aff=14, tru=14, chem=8)
            $ adjust_bond("amelia", aff=12, tru=8, chem=6)
            show sophie blushing at right_slot
            sophie_w "Thank you, [player_name]. I'm glad I could help you feel a little less lost."

    scene bg family_home with fade
    show ethan serious at left_slot
    show daniel angry at right_slot
    daniel "I told you to drop it. Do you have any idea who watches those logs?"
    mc "Your name is stamped on the Meridian crate that boarded Flight 409, Daniel."
    $ clues.append("daniel_audit_warning")
    show daniel sad at right_slot
    daniel "Dad kept Aether Air's hangar honest for twenty years. Six months before 409, I caught Meridian slipping uncertified firmware into regional planes. They pulled my badge forty-eight hours later."
    daniel_w "Then they threatened to blame Dad's final ledger and yank Olivia's house lease. Making you hate me was the only shield I had left."

    menu:
        "You should've trusted us—but we're on the same side now.":
            $ adjust_bond("daniel", aff=24, tru=25)
            daniel "Damn it, [player_name]… the engineer in Row 14 was Elena Vance. She used to intern under Dad at Harbor Hangar."
        "Prove it. Hand over the original audit report.":
            $ adjust_bond("daniel", aff=12, tru=12)
            daniel "Fair. Dad's original ledger is under my spare tire. Ask about Row 14D—Elena Vance."

    scene bg cg_crash with fade
    show elena worried at center_slot
    elena_fb "Seat 14D isn't yours tonight, Ethan—trade me the aisle! Keep the drive zipped in my coat!"

    scene bg family_home with dissolve
    show ethan crying at center_slot
    narrator "When the flash fades, Ethan is staring down at his own shaking hands on the steps."

    jump chapter4_start
