## UNIVERSAL — Dedicated Dialogue Typography Styles

style default:
    font gui.text_font
    size gui.text_size
    color gui.text_color

style speaker_plate_frame is frame:
    background "gui/namebox_decor.png"
    padding (32, 10, 44, 8)
    yminimum 50
    xalign 0.0

style speaker_plate_text is text:
    font gui.thought_font
    size 28
    bold True

style dialogue_box_frame is frame:
    background "gui/textbox_decor.png"
    padding (64, 38, 64, 24)
    xfill True
    yminimum 250

style thought_dialogue is text:
    font gui.thought_font
    italic True
    size 33
    color "#c4d2e8"
    line_spacing 6

style whisper_dialogue is text:
    italic True
    size 28
    color "#e2e8f0d8"
    line_spacing 5

style shout_dialogue is text:
    bold True
    size 40
    color "#ffffff"
    outlines [(2, "#090d19", 0, 2)]

style distant_dialogue is text:
    italic True
    size 29
    color "#cbd5e1b8"

style flashback_dialogue is text:
    font gui.thought_font
    italic True
    size 33
    color "#f0dec2"

style quick_bar_button_text is text:
    size 21
    color "#cbd5e1"
    hover_color "#7dd3fc"
    selected_color "#34d399"
