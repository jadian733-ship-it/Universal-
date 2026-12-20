## UNIVERSAL — Character Definitions & Exact Signature Colours

## Protagonist (name chosen in Prologue)
default player_name = "Noah"

define mc = Character("[player_name]", who_color="#f8fafc", what_color="#ffffff", what_prefix="", what_suffix="")
define narrator = Character(None, what_color="#e2e8f0", what_prefix="", what_suffix="")

## Internal thought speaker: NO speaker plate, ALWAYS (parentheses), italic serif, muted slate-blue
define thought = Character(
    None,
    what_style="thought_dialogue",
    what_prefix="(",
    what_suffix=")",
)

## Main Cast — exact signature colors
define ethan   = Character("ETHAN",   who_color="#7dd3fc", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define olivia  = Character("OLIVIA",  who_color="#34d399", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define chloe   = Character("CHLOE",   who_color="#fbbf24", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define madison = Character("MADISON", who_color="#a78bfa", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define sophie  = Character("SOPHIE",  who_color="#d8e0eb", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define amelia  = Character("AMELIA",  who_color="#fb8a73", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])
define daniel  = Character("DANIEL",  who_color="#ef5350", what_color="#ffffff", who_outlines=[(2, "#070d1c", 0, 1)])

## Supporting Cast
define doctor  = Character("DR. PATEL", who_color="#94a3b8", what_color="#f8fafc")
define elena   = Character("ELENA",     who_color="#93c5fd", what_color="#f8fafc")

## Special delivery wrappers (whisper / shout / distant / flashback)
init python:
    def make_delivery(base_char, style_name):
        return Character(
            base_char.name,
            who_color=base_char.who_args.get("color", "#ffffff"),
            what_style=style_name,
            who_outlines=[(2, "#070d1c", 0, 1)],
        )

define olivia_w   = make_delivery(olivia,  "whisper_dialogue")
define ethan_w    = make_delivery(ethan,   "whisper_dialogue")
define chloe_w    = make_delivery(chloe,   "whisper_dialogue")
define madison_w  = make_delivery(madison, "whisper_dialogue")
define sophie_w   = make_delivery(sophie,  "whisper_dialogue")
define daniel_w   = make_delivery(daniel,  "whisper_dialogue")
define mc_w       = Character("[player_name]", who_color="#f8fafc", what_style="whisper_dialogue")

define olivia_s   = make_delivery(olivia,  "shout_dialogue")
define ethan_s    = make_delivery(ethan,   "shout_dialogue")
define madison_s  = make_delivery(madison, "shout_dialogue")
define amelia_s   = make_delivery(amelia,  "shout_dialogue")
define elena_s    = make_delivery(elena,   "shout_dialogue")
define mc_s       = Character("[player_name]", who_color="#f8fafc", what_style="shout_dialogue")

define elena_fb   = make_delivery(elena,   "flashback_dialogue")
define elena_dist = make_delivery(elena,   "distant_dialogue")

## Hidden Relationship, Trust & Chemistry state (visible ONLY inside Journal screen)
default affinity = {
    "olivia": 48,
    "ethan": 66,
    "chloe": 26,
    "madison": 16,
    "sophie": 28,
    "amelia": 30,
    "daniel": -12,
}

default trust = {
    "olivia": 55,
    "ethan": 70,
    "chloe": 32,
    "madison": 22,
    "sophie": 36,
    "amelia": 35,
    "daniel": 5,
}

default chemistry = {
    "olivia": 30,
    "ethan": 10,
    "chloe": 22,
    "madison": 18,
    "sophie": 16,
    "amelia": 20,
    "daniel": 0,
}

default clues = []
default flags = []
default inspected_hotspots = []
default phone_messages = [
    ("olivia",  "09:12 AM", "Did you eat anything yet or are you surviving purely off hospital air?", False),
    ("mc",      "09:14 AM", "Surviving off spite and questionable toast.", True),
    ("olivia",  "09:15 AM", "Ugh. Meet me downstairs at 10. I brought the good hoodie.", False),
    ("chloe",   "Yesterday", "WAIT is it true Olivia gave you the attic room?!", False),
    ("ethan",   "Wed",      "Hey, my head feels like static. Don't trust anyone asking about 14D.", False),
]

## Background image aliases
image bg hospital_room   = "images/universal_hospital_room_1797756399435.jpg"
image bg olivia_living   = "images/universal_olivia_house_1797756400560.jpg"
image bg olivia_kitchen  = "images/universal_olivia_house_1797756400560.jpg"
image bg school_campus   = "images/universal_school_campus_1797756399575.jpg"
image bg school_rooftop  = "images/universal_title_bg_1797756399447.jpg"
image bg street_twilight = "images/universal_street_twilight_1797756401705.jpg"
image bg family_home     = "images/universal_street_twilight_1797756401705.jpg"
image bg harbor_tower    = "images/universal_street_twilight_1797756401705.jpg"
image bg cg_crash        = "images/universal_cg_crash_1797756401818.jpg"
image bg cg_rooftop_dawn = "images/universal_title_bg_1797756399447.jpg"

## Transparent Anime Character Sprite Aliases
image olivia  = "images/characters/olivia.png"
image chloe   = "images/characters/chloe.png"
image madison = "images/characters/madison.png"
image sophie  = "images/characters/sophie.png"
image amelia  = "images/characters/amelia.png"
image ethan   = "images/characters/ethan.png"
image daniel  = "images/characters/daniel.png"
image elena   = "images/characters/elena.png"
