## UNIVERSAL — ATL Character Transforms & 5-Frame Physical Interactions

transform left_slot:
    xalign 0.22
    yalign 1.0
    zoom 1.0
    on show:
        alpha 0.0 yoffset 22
        easein 0.28 alpha 1.0 yoffset 0

transform center_slot:
    xalign 0.50
    yalign 1.0
    zoom 1.0
    on show:
        alpha 0.0 yoffset 22
        easein 0.28 alpha 1.0 yoffset 0

transform right_slot:
    xalign 0.78
    yalign 1.0
    zoom 1.0
    on show:
        alpha 0.0 yoffset 22
        easein 0.28 alpha 1.0 yoffset 0

transform lean_in:
    ease 0.35 zoom 1.06 yoffset -10

transform step_back:
    ease 0.35 zoom 0.96 yoffset 6

transform nervous_shake:
    linear 0.07 xoffset -6
    linear 0.07 xoffset 6
    linear 0.07 xoffset -4
    linear 0.07 xoffset 4
    linear 0.07 xoffset 0

transform screen_shake:
    linear 0.06 xoffset -12 yoffset 6
    linear 0.06 xoffset 12 yoffset -5
    linear 0.06 xoffset -8 yoffset 4
    linear 0.06 xoffset 0 yoffset 0

## 5-Stage Frame-Based Physical Interaction Screen
screen interaction_sequence(title, accent, frames):
    zorder 110
    modal True
    timer 2.6 action Return(True)

    add Solid("#050914bb")
    frame:
        xalign 0.5
        yalign 0.45
        xsize 820
        background Solid("#0d1426fa")
        padding (44, 34)
        vbox:
            spacing 16
            xalign 0.5
            text title.upper() size 24 bold True color accent xalign 0.5 kerning 3.0
            for idx, line in enumerate(frames):
                text line size 25 italic True font gui.thought_font color "#e2e8f0" xalign 0.5
            textbutton "Continue" action Return(True) xalign 0.5 text_color accent

init python:
    def play_interaction(title, accent, frames):
        renpy.call_screen("interaction_sequence", title=title, accent=accent, frames=frames)

    def adjust_bond(char_id, aff=0, tru=0, chem=0):
        affinity[char_id] = max(-50, min(100, affinity.get(char_id, 0) + aff))
        trust[char_id] = max(0, min(100, trust.get(char_id, 0) + tru))
        chemistry[char_id] = max(0, min(100, chemistry.get(char_id, 0) + chem))
