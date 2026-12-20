## UNIVERSAL — Chapter 2: The Seat Next to Nowhere

label chapter2_start:
    scene bg street_twilight with fade
    narrator "Rain turns Portside Promenade into wet mirrors. Every shop window glows gold against the violet dusk."

    show ethan smiling at center_slot
    ethan "Whoa—don't stare like I walked out of a horror movie, man. Sit down before the waitress realizes I forgot my own address."

    mc "Five days, Ethan. You vanished out of a hospital bed before sunrise and didn't send a single text."

    menu:
        "Pull him into a quick bro-hug—glad he's alive":
            $ adjust_bond("ethan", aff=14, tru=12)
            $ play_interaction("Hold On", "#7dd3fc", [
                "The noise in the room drops away.",
                "A step forward without thinking.",
                "Arms wrap warmly around shoulders.",
                "Steady heartbeat, slow exhale.",
                "A quiet grin.",
            ])
            show ethan sad at center_slot
            ethan "Heh… ribs still bruised, dude. I woke up two nights before you. A Meridian adjuster asked for Row 14 with a forged waiver, so I grabbed a coat and bolted down the stairs."
        "Keep him talking—who moved him out of Saint Claire?":
            $ adjust_bond("ethan", aff=6, tru=8)
            show ethan worried at center_slot
            ethan "Fair. I heard a grey-suited Meridian adjuster pressing the nurse about Row 14, freaked out, and ran."

    $ clues.append("marc_keyfob")
    $ play_interaction("Hidden Keyfob", "#7dd3fc", [
        "Something glints inside the coat lining.",
        "You reach into the zipped seam.",
        "Fingers close around cold steel.",
        "A micro-drive slides into view.",
        "Engraved cleanly: M.A.R.C.",
    ])

    ethan_w "Look what was zipped inside this borrowed coat. Tell me you recognize that stamp."
    show olivia surprised at left_slot
    show ethan surprised at right_slot
    olivia "Wait… Meridian Aviation Research? That's the contractor Daniel's firm handles freight for!"
    show olivia blushing at left_slot
    show ethan laughing at right_slot
    ethan "Wait—hold EVERYTHING. You're seriously crashing with Olivia AND four other girls right now?! Bro, that is wildly unfair."

    scene bg street_twilight with dissolve
    show sophie serious at left_slot
    show ethan serious at right_slot
    $ clues.append("sealed_crate_log")
    sophie_w "I'm in. Priority freight addendum—184 kilograms, sealed twelve hours before takeoff. Authorized by Daniel Hayes."
    thought "And right underneath it: CVR 11:42 to 12:07 redacted by Meridian Legal."

    menu:
        "Ask Olivia before pointing fingers at Daniel.":
            $ adjust_bond("olivia", aff=10, tru=12)
            $ adjust_bond("daniel", aff=8, tru=8)
            sophie "Decent instinct. Still saving a backup."
        "Copy every page onto Sophie's drive right now.":
            $ adjust_bond("sophie", aff=10, tru=10)
            $ adjust_bond("ethan", aff=6)
            $ adjust_bond("daniel", aff=-5)
            sophie "Already mirrored."

    ethan_s "Okay, cool, super normal! Time to see if our concussed legs still know what a fire exit looks like!"

    jump chapter3_start
