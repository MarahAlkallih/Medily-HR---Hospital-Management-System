import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Box
} from "@mui/material";
import { styled } from '@mui/system';

// أنماط مخصصة
const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    fontFamily: "'Cairo', sans-serif",
    direction: 'rtl',
  },
}));

const StyledDialogTitle = styled(DialogTitle)({
  fontWeight: 'bold',
  textAlign: 'center',
  fontSize: '1.2rem',
  padding: '16px 24px',
  backgroundColor: '#f8f9fa',
  borderBottom: '1px solid #e0e0e0',
});

const StyledDialogContent = styled(DialogContent)({
  padding: '20px 24px',
});

const StyledDialogActions = styled(DialogActions)({
  padding: '16px 24px',
  justifyContent: 'flex-start',
  gap: '1rem',
});

const StyledTextField = styled(TextField)({
  '& .MuiInputBase-root': {
    borderRadius: '6px',
    fontFamily: "'Cairo', sans-serif",
  },
  '& .MuiInputLabel-root': {
    fontFamily: "'Cairo', sans-serif",
  },
});

const PrimaryButton = styled(Button)({
  background: 'linear-gradient(45deg, #E38EE9, #8C80BF)',
  color: 'white !important',
  fontWeight: 600,
  padding: '8px 20px',
  borderRadius: '6px',
  '&:hover': {
    background: 'linear-gradient(45deg, #d87ce0, #7d70b0)',
  },
});

const SecondaryButton = styled(Button)({
  borderColor: '#8C80BF',
  color: '#8C80BF !important',
  fontWeight: 600,
  padding: '8px 20px',
  borderRadius: '6px',
  '&:hover': {
    backgroundColor: 'rgba(140, 128, 191, 0.1)',
  },
});

export default function EditModal({
  open,
  onClose,
  onSubmit,
  name,
  setName,
  type,
  setType,
  title = "تعديل البيانات",
  nameLabel = "الاسم",
  typeLabel = "النوع"
}) {
  const { aq = [] } = useSelector((state) => state.qualifications || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) {
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    let tempErrors = {};
    if (!name?.trim()) tempErrors.name = "الاسم مطلوب";
    if (typeof type === "string" && !type?.trim())
      tempErrors.type = "النوع مطلوب";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSubmit();
    onClose();
  };

  // إنشاء أنواع فريدة من المؤهلات
  const uniqueTypes = [...new Set(aq.map(item => item.type))];
  
  return (
    <StyledDialog 
      open={open} 
      onClose={onClose} 
      fullWidth 
      maxWidth={type ? "sm" : "xs"}
      BackdropProps={{
        style: {
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(2px)',
        }
      }}
    >
      <StyledDialogTitle>
        {title}
      </StyledDialogTitle>

      <StyledDialogContent>
        <Box sx={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: 2, 
          mt: 1,
          fontFamily: "'Cairo', sans-serif"
        }}>
          <StyledTextField
            label={nameLabel}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            variant="outlined"
          />

          {typeof type === "string" && (
            <StyledTextField
              select
              label={typeLabel}
              value={type}
              onChange={(e) => setType(e.target.value)}
              error={!!errors.type}
              helperText={errors.type}
              fullWidth
              variant="outlined"
            >
              <MenuItem value="">اختر النوع</MenuItem>
              {uniqueTypes.map((typeValue, index) => (
                <MenuItem key={index} value={typeValue}>
                  {typeValue}
                </MenuItem>
              ))}
            </StyledTextField>
          )}
        </Box>
      </StyledDialogContent>

      <StyledDialogActions>
        <SecondaryButton
          onClick={onClose}
          variant="outlined"
        >
          إلغاء
        </SecondaryButton>
        <PrimaryButton
          onClick={handleSave}
          variant="contained"
        >
          حفظ
        </PrimaryButton>
      </StyledDialogActions>
    </StyledDialog>
  );
}