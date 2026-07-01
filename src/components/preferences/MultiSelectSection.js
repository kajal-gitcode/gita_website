import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
} from "@mui/material";

export default function MultiSelectSection({
  label,
  options,
  value,
  onChange,
}) {
  return (
    <Box sx={{ mb: 3 }}>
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
        {label}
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

            "&:hover fieldset": {
              borderColor: "#fb923c",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#ea580c",
              borderWidth: 2,
            },
          },
        }}
      >
        <Select
          multiple
          value={value}
          onChange={(e) => onChange(e.target.value)}
          renderValue={(selected) => {
            if (selected.length === 0) {
              return (
                <span style={{ color: "#9ca3af" }}>
                  None selected
                </span>
              );
            }

            const labels = options
              .filter((o) => selected.includes(o.value))
              .map((o) => o.label);

            if (labels.length <= 2) {
              return labels.join(", ");
            }

            console.log("renderValue:", labels);

            return `${labels[0]}, ${labels[1]} +${labels.length - 2}`;
          }}
          MenuProps={{
            PaperProps: {
              sx: {
                mt: 1,
                borderRadius: 2,
                bgcolor: "#fffaf3",

                "& .MuiMenuItem-root": {
                  py: 1,

                  "&:hover": {
                    bgcolor: "#ffedd5",
                  },

                  "&.Mui-selected": {
                    bgcolor: "#fed7aa",
                  },

                  "&.Mui-selected:hover": {
                    bgcolor: "#fdba74",
                  },
                },
              },
            },
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
            >
              <Checkbox
                checked={value.includes(option.value)}
                sx={{
                  color: "#fb923c",
                  "&.Mui-checked": {
                    color: "#ea580c",
                  },
                }}
              />

              <ListItemText
                primary={option.label}
                primaryTypographyProps={{
                  fontWeight: value.includes(option.value)
                    ? 600
                    : 400,
                }}
              />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
