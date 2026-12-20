## UNIVERSAL — Chapter 4: Revised Manifest

label chapter4_start:
    scene bg olivia_living with fade
    show sophie serious at left_slot
    show olivia worried at right_slot

    $ clues.append("revised_manifest")
    sophie "It's a newly issued public manifest for Flight Aether 409. Someone wants us to notice they didn't just erase Elena Vance anymore."
    thought "They're scrubbing us out of the flight one line at a time."

    show ethan nervous at left_slot
    show madison angry at right_slot
    madison_s "Quit cracking jokes, Ethan! Somebody knows where [player_name] sleeps now!" with screen_shake

    $ phone_messages.append(("daniel", "09:58 PM", "Locks checked? Do NOT open the side gate tonight.", False))
    narrator "Minutes later, every single light in Harbor Terrace dies at once."

    show amelia surprised at left_slot
    show chloe nervous at right_slot
    amelia_s "Okay, nobody move! I have a giant wooden spoon and zero fear of haunted Wi-Fi routers!"

    menu:
        "Stay inside and steady everyone until the storm passes":
            $ adjust_bond("olivia", aff=10, tru=12, chem=6)
            $ adjust_bond("madison", aff=8, tru=10, chem=6)
            show olivia worried at center_slot
            olivia_w "Thank you… you're the only person keeping my hands from shaking right now."
        "Check the breaker box outside with Ethan":
            $ adjust_bond("ethan", aff=12, tru=12)
            $ adjust_bond("daniel", aff=6, tru=10)
            show ethan serious at center_slot
            ethan "Clean snip across the main switch. Wait—something just clicked back."

    $ clues.append("tower_backup_location")
    ethan "I jammed the second half of Elena's black-box backup inside the old coastal signal tower panel."

    show olivia surprised at left_slot
    show daniel serious at right_slot
    daniel "Grab your coats. If Meridian thinks they can creep onto my sister's porch to bury Flight 409, they just lost my silence."

    jump chapter5_start
