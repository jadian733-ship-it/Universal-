## UNIVERSAL — Gold-Bordered Smoky VN Typography & UI Styles

style default:
    font gui.text_font
    size gui.text_size
    color gui.text_color

style speaker_plate_text is text:
    font gui.text_font
    size 38
    bold True
    outlines [(2, "#000000dd", 0, 2)]

style dialogue_box_frame is frame:
    background "gui/textbox_gold.png"
    padding (76, 30, 68, 26)
    xfill True
    yminimum 240

style dialogue_box_narration is frame:
    background "gui/textbox_gold.png"
    padding (64, 38, 64, 32)
    xfill True
    yminimum 240

style thought_dialogue is text:
    size 33
    color "#f2f0ec"
    line_spacing 6

style whisper_dialogue is text:
    italic True
    size 29
    color "#e2e8f0e0"
    line_spacing 5

style shout_dialogue is text:
    bold True
    size 40
    color "#ffffff"
    outlines [(2, "#000000ee", 0, 2)]

style distant_dialogue is text:
    italic True
    size 29
    color "#d8d4cca8"

style flashback_dialogue is text:
    font gui.thought_font
    italic True
    size 33
    color "#f5e3c2"

style quick_side_button_text is text:
    size 28
    color "#e8e4dcb8"
    hover_color "#f5b82e"
    selected_color "#f5b82e"
    outlines [(2, "#000000dd", 0, 1)]

style gold_nav_button_text is text:
    size 28
    color "#c2bbb0"
    hover_color "#f5c04e"
    selected_color "#ffffff"
    insensitive_color "#6c675e"
