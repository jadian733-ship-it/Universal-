## UNIVERSAL — Gold-Bordered Smoky VN Screens (Left Quick Menu, Internal Speaker, Tabbed Save/Load)

screen say(who, what):
    style_prefix "say"

    hbox:
        xalign 0.5
        yalign 1.0
        yoffset -22
        spacing 36
        xmaximum 1820
        xfill True

        vbox:
            yalign 1.0
            spacing 10
            textbutton _("Hide") action HideInterface() text_style "quick_side_button_text"
            textbutton _("Menu") action ShowMenu("save") text_style "quick_side_button_text"
            textbutton _("Back") action Rollback() text_style "quick_side_button_text"
            textbutton _("Skip") action Skip() alternate Skip(fast=True, confirm=True) text_style "quick_side_button_text"
            textbutton _("Auto") action Preference("auto-forward", "toggle") text_style "quick_side_button_text"

        frame:
            id "window"
            style ("dialogue_box_frame" if who is not None else "dialogue_box_narration")
            vbox:
                spacing 14
                xfill True
                if who is not None:
                    text who id "who" style "speaker_plate_text"
                    add Solid("#f0e5cf88") ysize 1 xsize 260
                text what id "what":
                    xfill True
                    min_width 1200

screen gold_menu_shell(title, active_tab):
    add "gui/menu_bg_gold.png"

    frame:
        xfill True
        ysize 88
        background Solid("#12100deb")
        padding (48, 0)
        hbox:
            yalign 0.5
            xfill True
            text "✦" size 38 color "#f0a81c" yalign 0.5
            hbox:
                xalign 0.5
                spacing 46
                for tab_label, tab_screen in [
                    ("Record",     "history"),
                    ("Save",       "save"),
                    ("Load",       "load"),
                    ("Characters", "journal_screen"),
                    ("Phone",      "phone_screen"),
                    ("System",     "preferences"),
                ]:
                    textbutton tab_label action ShowMenu(tab_screen) text_style "gold_nav_button_text"

    add Solid("#d49419a8") ypos 88 ysize 2 xfill True
    text title xpos 0.5 xanchor 0.5 ypos 132 size 48 color "#f7f2e8" font gui.thought_font

    add Solid("#d4941958") ypos 1004 ysize 1 xfill True
    frame:
        ypos 1005
        ysize 75
        xfill True
        background Solid("#0b0a08eb")
        padding (48, 0)
        textbutton _("Return") action Return() yalign 0.5 text_style "gold_nav_button_text"

screen save():
    tag menu
    use gold_menu_shell("Save", "save")
    use file_slots("save")

screen load():
    tag menu
    use gold_menu_shell("Load", "load")
    use file_slots("load")

screen file_slots(mode):
    grid 3 2:
        xalign 0.5
        yalign 0.54
        spacing 42
        for i in range(1, 7):
            button:
                action FileAction(i)
                xsize 384
                ysize 252
                background None
                padding (0, 0)
                vbox:
                    spacing 10
                    frame:
                        xsize 384
                        ysize 216
                        background ("gui/slot_empty.png" if not FileLoadable(i) else Solid("#080706"))
                        padding (0, 0)
                        if FileLoadable(i):
                            add FileScreenshot(i) size (384, 216)
                    text (FileTime(i, format=_("{#file_time}%b %d, %H:%M"), empty=_("Empty Slot"))) xalign 0.5 size 20 color "#f0eae0"

screen phone_screen():
    tag menu
    use gold_menu_shell("Phone", "phone")
    frame:
        xalign 0.5
        yalign 0.56
        xsize 760
        ysize 680
        background Solid("#14110de8")
        padding (32, 26)
        viewport:
            scrollbars "vertical"
            mousewheel True
            vbox:
                spacing 14
                for sender_id, ts, body, is_me in phone_messages:
                    vbox:
                        xalign (1.0 if is_me else 0.0)
                        xmaximum 540
                        if not is_me:
                            text sender_id.upper() size 18 bold True color (
                                "#34d399" if sender_id == "olivia" else
                                "#fbbf24" if sender_id == "chloe" else
                                "#7dd3fc" if sender_id == "ethan" else
                                "#ef5350"
                            )
                        frame:
                            background Solid("#e59b0c30" if is_me else "#211d18e8")
                            padding (18, 12)
                            text body size 23 color "#f5f0e6"
                        text ts size 16 color "#9e968a" xalign (1.0 if is_me else 0.0)

screen journal_screen():
    tag menu
    use gold_menu_shell("Characters", "journal")
    grid 2 4:
        xalign 0.5
        yalign 0.56
        spacing 22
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
                xsize 540
                background Solid("#14110de6")
                padding (24, 18)
                vbox:
                    spacing 6
                    text cname size 26 bold True color ccolor
                    text "Affinity: [affinity[cid]]   Trust: [trust[cid]]   Chemistry: [chemistry[cid]]" size 20 color "#dcd4c6"
        null

screen living_room_hotspots():
    textbutton "Check Flight Stub" xpos 320 ypos 480 action [AddToSet(inspected_hotspots, "stub"), AddToSet(clues, "boarding_stub_14cd"), Notify("Found torn boarding stub: 14C / 14D!")]
    textbutton "Inspect Key Hook"  xpos 1260 ypos 410 action [AddToSet(inspected_hotspots, "keys"), Notify("Five color-coded house keys—plus a fresh brass spare.")]
    textbutton "Read Corkboard"    xpos 860 ypos 320 action [AddToSet(inspected_hotspots, "board"), Notify("Chore wheel lists Pancakes: Amelia (NO FIRE).")]
