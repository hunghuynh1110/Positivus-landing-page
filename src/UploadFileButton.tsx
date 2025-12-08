import { useState } from "react";
import { Button, Box, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  width: 1,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
});

function InputFileUpload() {
  const [files, setFiles] = useState<FileList | null>(null);
  const handleRemoveFile = (fileToRemove: File) => {
    if (!files) return;
    const newFiles = Array.from(files).filter(
      (file) => file.name !== fileToRemove.name
    );
    const dataTransfer = new DataTransfer();
    newFiles.forEach((file) => dataTransfer.items.add(file));
    setFiles(dataTransfer.files);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(event.target.files);
  };

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      <Button
        component="label"
        variant="contained"
        startIcon={<CloudUploadIcon />}
        sx={{ alignSelf: "flex-start" }}
      >
        Upload files
        <VisuallyHiddenInput type="file" multiple onChange={handleChange} />
      </Button>

      {files && (
        <Box>
          {Array.from(files).map((file) => (
            <Box display="flex" alignItems="center" gap={1} key={file.name}>
              <Typography key={file.name} fontSize={14}>
                📄 {file.name}
              </Typography>
              <Button
                sx={{ fontSize: 20, height: 24, minWidth: 24, lineHeight: 1 }}
                onClick={() => handleRemoveFile(file)}
              >
                -
              </Button>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default InputFileUpload;
