## UNIVERSAL — Native Ren'Py 8 Configuration

define config.name = _("UNIVERSAL")
define gui.show_name = True
define config.version = "2.0.0"

define gui.about = _p("""
UNIVERSAL is an interactive anime visual novel covering the Prologue and Chapters 1–5.

Built with dedicated speaker-name plates, internal thought typography, whisper/shout/distant/flashback styles, 18 expressions, 5-frame physical interactions, phone messages, and hidden trust/chemistry tracking inside the Journal.
""")

define build.name = "UNIVERSAL"
define config.save_directory = "UNIVERSAL-1797756399"

define config.has_sound = True
define config.has_music = True
define config.has_voice = True

define config.enter_transition = dissolve
define config.exit_transition = dissolve
define config.intra_transition = Dissolve(0.25)
define config.after_load_transition = Dissolve(0.3)
define config.end_game_transition = Fade(0.5, 0.2, 0.5)

define config.window = "auto"
define config.window_show_transition = Dissolve(0.18)
define config.window_hide_transition = Dissolve(0.18)

default preferences.text_cps = 46
default preferences.afm_time = 15

define config.screen_width = 1920
define config.screen_height = 1080
define config.layers = ['master', 'transient', 'screens', 'overlay']

## Android / Mobile packaging defaults
define build.include_update = False
init python:
    build.classify('**~', None)
    build.classify('**.bak', None)
    build.classify('**/.**', None)
    build.classify('**/#**', None)
    build.classify('**/thumbs.db', None)
    build.classify('game/**.rpy', 'all')
    build.classify('game/**.rpyc', 'all')
    build.classify('game/images/**', 'all')
    build.classify('game/audio/**', 'all')
