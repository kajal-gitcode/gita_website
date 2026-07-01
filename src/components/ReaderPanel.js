import {
  Box,
  Divider,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { SCRIPTS } from "../constants/ReaderOptions";
import {
  AUDIO_OPTIONS,
  ENGLISH_TRANSLATIONS,
  HINDI_TRANSLATIONS,
  ENGLISH_COMMENTARIES,
  HINDI_COMMENTARIES,
  SANSKRIT_COMMENTARIES,
} from "../constants/ReaderOptions";
import MultiSelectSection from "./preferences/MultiSelectSection";
import { useReader } from "../context/ReaderContext";

export default function ReaderPanel() {
  const { preferences, setPreferences } = useReader();

  return (
    <>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Reader Preferences
      </Typography>

      <Divider sx={{ my: 2 }} />

      {/*******************SCRIPT SELECTION******************/}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="subtitle2"
          sx={{
            mb: 1,
            fontWeight: 700,
            color: "#ea580c",// Tailwind orange-600
            letterSpacing: 0.6,
            textTransform: "uppercase",
          }}
        >
          Script
        </Typography>

        <FormControl
          fullWidth
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#fff7ed", // orange-50
              borderRadius: 2,

              "& fieldset": {
                borderColor: "#fdba74",
              },

              "&:hover": {
                backgroundColor: "#ffedd5", // orange-100
              },

              "&:hover fieldset": {
                borderColor: "#fb923c",
              },

              "&.Mui-focused": {
                backgroundColor: "#fff7ed",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#ea580c",
                borderWidth: 2,
              },
            },

            "& .MuiSelect-select": {
              fontWeight: 500,
            },

            "& .MuiSvgIcon-root": {
              color: "#ea580c",
            },
          }}
        >
          <Select
            value={preferences.selectedScript}
            onChange={(e) =>
              setPreferences((prev) => ({
                ...prev,
                selectedScript: e.target.value,
              }))
            }
            MenuProps={{
              PaperProps: {
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  bgcolor: "#fffaf3",

                  "& .MuiMenuItem-root": {
                    color: "#7c2d12",

                    "&:hover": {
                      bgcolor: "#ffedd5",
                    },

                    "&.Mui-selected": {
                      bgcolor: "#fed7aa",
                      color: "#9a3412",
                      fontWeight: 600,
                    },

                    "&.Mui-selected:hover": {
                      bgcolor: "#fdba74",
                    },
                  },
                },
              },
            }}
          >
            {SCRIPTS.map((script) => (
              <MenuItem key={script.value} value={script.value}>
                {script.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {/*******************SCRIPT SELECTION DONEE******************/}

      {/*******************AUDIO SELECTION******************/}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="subtitle2"
          sx={{
            mb: 1,
            fontWeight: 700,
            color: "#ea580c",
            letterSpacing: 0.6,
            textTransform: "uppercase",
          }}
        >
          Audio
        </Typography>

        <FormControl
          fullWidth
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#fff7ed",
              borderRadius: 2,

              "& fieldset": {
                borderColor: "#fdba74",
              },

              "&:hover": {
                backgroundColor: "#ffedd5",
              },

              "&:hover fieldset": {
                borderColor: "#fb923c",
              },

              "&.Mui-focused": {
                backgroundColor: "#fff7ed",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#ea580c",
                borderWidth: 2,
              },
            },

            "& .MuiSelect-select": {
              fontWeight: 500,
            },

            "& .MuiSvgIcon-root": {
              color: "#ea580c",
            },
          }}
        >
          <Select
            value={preferences.selectedAudio}
            onChange={(e) =>
              setPreferences((prev) => ({
                ...prev,
                selectedAudio: e.target.value,
              }))
            }
            MenuProps={{
              PaperProps: {
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  bgcolor: "#fffaf3",

                  "& .MuiMenuItem-root": {
                    color: "#7c2d12",

                    "&:hover": {
                      bgcolor: "#ffedd5",
                    },

                    "&.Mui-selected": {
                      bgcolor: "#fed7aa",
                      color: "#9a3412",
                      fontWeight: 600,
                    },

                    "&.Mui-selected:hover": {
                      bgcolor: "#fdba74",
                    },
                  },
                },
              },
            }}
          >
            {AUDIO_OPTIONS.map((audio) => (
              <MenuItem key={audio.value} value={audio.value}>
                {audio.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {/*******************AUDIO SELECTION DONEE******************/}

      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h6"
          sx={{ mb: 2, fontWeight: 600 }}
        >
          Translations
        </Typography>

        <MultiSelectSection
          label="English"
          options={ENGLISH_TRANSLATIONS}
          value={preferences.selectedEnglishTranslations}
          onChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              selectedEnglishTranslations: value,
            }))
          }
        />

        <MultiSelectSection
          label="Hindi"
          options={HINDI_TRANSLATIONS}
          value={preferences.selectedHindiTranslations}
          onChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              selectedHindiTranslations: value,
            }))
          }
        />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h6"
          sx={{ mb: 2, fontWeight: 600 }}
        >
          Commentaries
        </Typography>

        <MultiSelectSection
          label="English"
          options={ENGLISH_COMMENTARIES}
          value={preferences.selectedEnglishCommentaries}
          onChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              selectedEnglishCommentaries: value,
            }))
          }
        />

        <MultiSelectSection
          label="Hindi"
          options={HINDI_COMMENTARIES}
          value={preferences.selectedHindiCommentaries}
          onChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              selectedHindiCommentaries: value,
            }))
          }
        />

        <MultiSelectSection
          label="Sanskrit"
          options={SANSKRIT_COMMENTARIES}
          value={preferences.selectedSanskritCommentaries}
          onChange={(value) =>
            setPreferences((prev) => ({
              ...prev,
              selectedSanskritCommentaries: value,
            }))
          }
        />
      </Box>
    </>
  );
}
