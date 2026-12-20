## UNIVERSAL — Custom Screens (Floating Speaker Plate, Phone, Journal, Quick Bar)

## Dedicated Say Screen: Speaker-name plate sits strictly ABOVE dialogue box, hidden for thoughts/narration.
screen say(who, what):
    style_prefix "say"

    frame:
        id "dialogue_outer"
        xalign 0.5
        yalign 1.0
        yoffset -18
        xmaximum 1680
        xfill True
        background None
        padding (0, 0)

        vbox:
            spacing 0
            xfill True

            # Floating Speaker Name Plate (hidden for internal thoughts & narration)
            if who is not None:
                frame:
                    style "speaker_plate_frame"
                    left_margin 28
                    text who id "who" style "speaker_plate_text"
            else:
                null height 44

            # Main Translucent Dialogue Box
            frame:
                id "window"
                style "dialogue_box_frame"
                vbox:
                    spacing 18
                    xfill True
                    text what id "what":
                        xfill True
                        min_width 1200

                    # Single-line utility bar
                    hbox:
                        xfill True
                        spacing 18
                        hbox:
                            spacing 20
                            textbutton _("Log")     action ShowMenu("history") text_style "quick_bar_button_text"
                            textbutton _("Auto")    action Preference("auto-forward", "toggle") text_style "quick_bar_button_text"
                            textbutton _("Skip")    action Skip() alternate Skip(fast=True, confirm=True) text_style "quick_bar_button_text"
                        hbox:
                            xalign 1.0
                            spacing 20
                            textbutton _("Phone")   action Show("phone_screen") text_style "quick_bar_button_text"
                            textbutton _("Journal") action Show("journal_screen") text_style "quick_bar_button_text"
                            textbutton _("Save")    action ShowMenu("save") text_style "quick_bar_button_text"
                            textbutton _("Menu")    action ShowMenu("navigation") text_style "quick_bar_button_text"

## Modern Phone Messaging Overlay
screen phone_screen():
    modal True
    zorder 120
    add Solid("#050914cc")
    frame:
        xalign 0.5
        yalign 0.5
        xsize 680
        ysize 820
        background Solid("#0b1224f5")
        padding (32, 28)

        vbox:
            spacing 16
            xfill True
            hbox:
                xfill True
                text "Messages" size 30 bold True color "#ffffff"
                textbutton "Close" action Hide("phone_screen") xalign 1.0 text_color "#7dd3fc"

            add Solid("#33415566") ysize 1

            viewport:
                scrollbars "vertical"
                mousewheel True
                ysize 660
                vbox:
                    spacing 14
                    for sender_id, ts, body, is_me in phone_messages:
                        vbox:
                            xalign (1.0 if is_me else 0.0)
                            xmaximum 500
                            if not is_me:
                                text sender_id.upper() size 18 bold True color (
                                    "#34d399" if sender_id == "olivia" else
                                    "#fbbf24" if sender_id == "chloe" else
                                    "#7dd3fc" if sender_id == "ethan" else
                                    "#ef5350"
                                )
                            frame:
                                background Solid("#0ea5e933" if is_me else "#1e293be6")
                                padding (18, 12)
                                text body size 23 color "#f8fafc"
                            text ts size 16 color "#64748b" xalign (1.0 if is_me else 0.0)

## Dedicated Journal Screen (Affinity, Trust, Chemistry shown ONLY here)
screen journal_screen():
    modal True
    zorder 120
    add Solid("#050914cc")
    frame:
        xalign 0.5
        yalign 0.5
        xsize 1180
        ysize 780
        background Solid("#0d1426fa")
        padding (40, 32)

        vbox:
            spacing 18
            xfill True
            hbox:
                xfill True
                text "Journal & Bonds" size 34 bold True color "#ffffff"
                textbutton "Close" action Hide("journal_screen") xalign 1.0 text_color "#7dd3fc"

            add Solid("#33415566") ysize 1

            grid 2 4:
                spacing 18
                xfill True
                for cid, cname, ccolor in [
                    ("olivia",  "Olivia Hayes",  "#34d399"),
                    ("ethan",   "Ethan Cole",    "#7dd3fc"),
                    ("chloe",   "Chloe Bennett", "#fbbf24"),
                    ("madison", "Madison Reed",  "#a78bfa"),
                    ("sophie",  "Sophie Carter", "#d8e0eb"),
                    ("amelia",  "Amelia Brooks", "#fb8a73"),
                    ("daniel",  "Daniel Hayes",  "#ef5350"),
                ]:
                    frame:
                        background Solid("#121b33")
                        padding (22, 16)
                        vbox:
                            spacing 6
                            text cname size 24 bold True color ccolor
                            text "Affinity: [affinity[cid]]   Trust: [trust[cid]]   Chemistry: [chemistry[cid]]" size 19 color "#cbd5e1"
                null

## Interactive Harbor Terrace Hotspot Screen
screen living_room_hotspots():
    textbutton "Check Flight Stub" xpos 320 ypos 480 action [AddToSet(inspected_hotspots, "stub"), AddToSet(clues, "boarding_stub_14cd"), Notify("Found torn boarding stub: 14C / 14D!")]
    textbutton "Inspect Key Hook"  xpos 1260 ypos 410 action [AddToSet(inspected_hotspots, "keys"), Notify("Five color-coded house keys—plus a fresh brass spare.")]
    textbutton "Read Corkboard"    xpos 860 ypos 320 action [AddToSet(inspected_hotspots, "board"), Notify("Chore wheel lists Pancakes: Amelia (NO FIRE).")]
