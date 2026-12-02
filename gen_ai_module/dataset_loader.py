# dataset_loader.py

import json

class DatasetLoader:
    def __init__(self, file_path):
        with open(file_path, "r") as f:
            self.data = json.load(f)

        self.themes = self.data["themes"]

    def get_all_themes(self):
        return list(self.themes.keys())

    def get_subthemes(self, theme_name):
        return self.themes[theme_name]["subthemes"]

    def get_events(self, theme_name, subtheme_index):
        return self.themes[theme_name]["subthemes"][subtheme_index]["events"]

    def get_event(self, theme_name, subtheme_index, event_index):
        return self.get_events(theme_name, subtheme_index)[event_index]
