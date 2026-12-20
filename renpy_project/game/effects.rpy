# UNIVERSAL — Cinematic Scene Effects & Eyelid Transitions (Ren'Py 8.x)
# Synced with src/components/CinematicEffects.tsx & src/index.css

init python:
    def _make_lid_solid():
        return Solid("#030306")

image fx_lid_top = Solid("#030306")
image fx_lid_bottom = Solid("#030306")
image fx_flash_white = Solid("#eef4ff")
image fx_flash_red = Solid("#d8242e88")
image fx_heartbeat_veil = Solid("#5c0e1666")

transform lid_top_open_groggy:
    xsize 1.0 ysize 0.56 ypos 0.0
    linear 0.45 ypos -0.26
    linear 0.25 ypos -0.04
    linear 0.45 ypos -0.40
    linear 0.25 ypos -0.18
    easeout 0.65 ypos -0.58

transform lid_bottom_open_groggy:
    xsize 1.0 ysize 0.56 ypos 0.44
    linear 0.45 ypos 0.70
    linear 0.25 ypos 0.48
    linear 0.45 ypos 0.84
    linear 0.25 ypos 0.62
    easeout 0.65 ypos 1.02

transform lid_top_close:
    xsize 1.0 ysize 0.56 ypos -0.58
    linear 0.52 ypos -0.16
    linear 0.24 ypos -0.24
    easein 0.55 ypos 0.0

transform lid_bottom_close:
    xsize 1.0 ysize 0.56 ypos 1.02
    linear 0.52 ypos 0.60
    linear 0.24 ypos 0.68
    easein 0.55 ypos 0.44

transform crash_shake_stage:
    xoffset 0 yoffset 0
    linear 0.06 xoffset -18 yoffset 10
    linear 0.06 xoffset 16 yoffset -12
    linear 0.07 xoffset -14 yoffset -8
    linear 0.07 xoffset 12 yoffset 9
    linear 0.08 xoffset -8 yoffset 5
    linear 0.08 xoffset 6 yoffset -4
    linear 0.1 xoffset 0 yoffset 0

transform lightning_pulse:
    alpha 0.0
    linear 0.05 alpha 0.92
    linear 0.07 alpha 0.15
    linear 0.06 alpha 0.78
    easeout 0.55 alpha 0.0

transform heartbeat_pulse_fx:
    alpha 0.0
    linear 0.18 alpha 0.68
    linear 0.18 alpha 0.22
    linear 0.16 alpha 0.54
    easeout 0.45 alpha 0.0
