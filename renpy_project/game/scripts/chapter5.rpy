## UNIVERSAL — Chapter 5: Universal Signal

label chapter5_start:
    scene bg harbor_tower with fade
    show olivia worried at left_slot
    show ethan serious at right_slot

    narrator "Wind howls off the bay as Daniel's headlights climb the coastal ridge."
    ethan_s "Found it! Duct-taped behind the fuse panel like the world's nerdiest buried treasure!"

    elena_fb "Meridian firmware override engaged without pilot clearance! Arthur Hayes signed off on a clean wing—do NOT let them pin this on Harbor Hangar!" with screen_shake

    show chloe smiling at left_slot
    show madison serious at right_slot
    chloe "Signal line is live! Say the word, [player_name]."

    menu:
        "Broadcast the full unedited audio and Daniel's audit log":
            $ flags.append("broadcast_complete")
            $ adjust_bond("olivia", aff=10, tru=10)
            $ adjust_bond("ethan", aff=10, tru=10)
            $ adjust_bond("daniel", aff=12, tru=15)
            narrator "The amber transmitter needle slams into green as the truth hits open air."
        "Broadcast the cockpit audio only—keep Daniel's name out":
            $ flags.append("broadcast_partial")
            $ adjust_bond("daniel", aff=8, tru=8)
            narrator "The signal slices into the storm before a sudden breaker surge knocks half the tower dark."

    $ clues.append("elena_beacon")
    elena_dist "If you're reading this, you cleared Arthur's name and remembered Seat 14D. Tell Olivia her dad would be proud. Look north past Harbor Light."

    scene bg cg_rooftop_dawn with fade
    show olivia smiling at left_slot
    show ethan laughing at right_slot
    ethan "Official house vote: can we finally eat breakfast somewhere not on fire?"

    show olivia blushing at center_slot
    olivia "Ready to head home, [player_name]? Your spare key still works… and this time, nobody's telling you to pack your bags."
    $ play_interaction("Closer", "#34d399", [
        "Morning light breaks across the bay.",
        "Fingers brush quietly together.",
        "Hands lock softly.",
        "Neither of you lets go.",
        "A new sky opens ahead.",
    ])

    if "broadcast_complete" in flags and len(clues) >= 5 and affinity["daniel"] >= 12:
        narrator "ENDING 1 OF 4 — True Broadcast: Shared Horizon."
    elif affinity["olivia"] >= 70 and "broadcast_complete" in flags:
        narrator "ENDING 2 OF 4 — Olivia's Promise."
    elif "broadcast_complete" in flags and len(clues) >= 3:
        narrator "ENDING 3 OF 4 — Bonds of Harbor Terrace."
    else:
        narrator "ENDING 4 OF 4 — Unfinished Sky."

    return
