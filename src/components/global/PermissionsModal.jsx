import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Modal,
  Box,
  Typography,
  Button,
  Checkbox,
  CircularProgress,
  Backdrop,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  styled,
  LinearProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  assignPermissionsToRole,
  getAllPermissions,
  getPermissionsByRole
} from '../../features/permissions/PermissionSlice.js';
import { toast } from 'react-toastify';

// ==================== Styled Components ====================
const GradientBox = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(45deg, #E38EE9, #8C80BF)',
  color: 'white',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(2),
  direction: 'rtl',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #E38EE9, #8C80BF)',
  color: 'white',
  fontWeight: 600,
  '&:hover': {
    background: 'linear-gradient(45deg, #d87ce0, #7d70b0)',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  },
  '&:disabled': {
    background: '#cccccc',
    cursor: 'not-allowed',
  },
}));

const CancelButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#f5f5f5',
  color: '#333',
  fontWeight: 600,
  border: '1px solid #ddd',
  '&:hover': {
    backgroundColor: '#e0e0e0',
  },
}));

const PermissionItem = styled(ListItem)(({ theme }) => ({
  transition: 'all 0.3s ease',
  direction: 'rtl',
  '&:hover': {
    backgroundColor: '#f8f8f8',
    borderRadius: theme.shape.borderRadius,
  },
}));

const PermissionList = styled(List)(({ theme }) => ({
  maxHeight: 300,
  overflowY: 'auto',
  border: '1px solid #eee',
  borderRadius: '8px',
  padding: '8px',
  backgroundColor: '#fafafa',
}));

const ProgressContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1,
}));

// ==================== Main Component ====================
export default function PermissionsModal({ open, onClose, roleName, id }) {
  const dispatch = useDispatch();
  const { allPermissions, loading, error } = useSelector((state) => state.permissions);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // ==================== Data Fetching ====================
  
  // Fetch all permissions when modal opens
  useEffect(() => {
    if (open) {
      dispatch(getAllPermissions());
    }
  }, [dispatch, open]);
  
  // Fetch role permissions when modal opens
  const fetchRolePermissions = useCallback(async () => {
    if (!open || !id) return;
    
    try {
      setIsLoading(true);
      const response = await dispatch(getPermissionsByRole(id)).unwrap();
      
      // Handle different response structures
      let permissions = [];
      if (Array.isArray(response)) {
        permissions = response;
      } else if (response?.permissions) {
        permissions = response.permissions;
      } else if (response?.data) {
        permissions = response.data;
      }
      
      setSelectedPermissions(permissions);
    } catch (err) {
      console.error('فشل جلب تصاريح الدور:', err);
      toast.error('فشل في جلب تصاريح الدور');
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, id, open]);
  
  // Fetch role permissions when modal opens
  useEffect(() => {
    fetchRolePermissions();
  }, [fetchRolePermissions]);
  
  // ==================== Event Handlers ====================
  
  // Handle checkbox change
  const handleCheckboxChange = useCallback((permName, checked) => {
    setSelectedPermissions(prev =>
      checked ? [...prev, permName] : prev.filter(name => name !== permName)
    );
  }, []);
  
  // Handle save permissions
  const handleSave = useCallback(async () => {
    if (!id || isSaving) return;
    
    try {
      setIsSaving(true);
      await dispatch(assignPermissionsToRole({
        roleId: id,
        permissions: selectedPermissions
      })).unwrap();
      
      toast.success('تم تحديث الصلاحيات بنجاح');
      onClose();
    } catch (err) {
      console.error('تفاصيل الخطأ:', err);
      toast.error(err.message || 'فشل في حفظ التصاريح');
    } finally {
      setIsSaving(false);
    }
  }, [dispatch, id, selectedPermissions, onClose, isSaving]);
  
  // Handle select all permissions
  const handleSelectAll = useCallback(() => {
    if (selectedPermissions.length === allPermissions?.length) {
      setSelectedPermissions([]);
    } else {
      setSelectedPermissions([...allPermissions]);
    }
  }, [allPermissions, selectedPermissions.length]);
  
  // ==================== Helper Functions ====================
  
  // Render loading state
  const renderLoading = () => (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: 200 
    }}>
      <CircularProgress size={60} />
      <Typography variant="body1" sx={{ ml: 2, fontFamily: 'Cairo, sans-serif' }}>
        جاري تحميل الصلاحيات...
      </Typography>
    </Box>
  );
  
  // Render empty state
  const renderEmpty = () => (
    <Box sx={{ 
      textAlign: 'center', 
      py: 4, 
      color: 'text.secondary',
      fontFamily: 'Cairo, sans-serif'
    }}>
      <Typography variant="body1">
        لا توجد تصاريح متاحة
      </Typography>
    </Box>
  );
  
  // Render permissions list
  const renderPermissionsList = () => (
    <>
      <Button
        variant="outlined"
        onClick={handleSelectAll}
        fullWidth
        sx={{ 
          mb: 2, 
          fontFamily: 'Cairo, sans-serif',
          fontWeight: 600
        }}
        disabled={isLoading || !allPermissions?.length}
      >
        {selectedPermissions.length === allPermissions.length ? 
          'إلغاء تحديد الكل' : 'تحديد الكل'
        }
      </Button>
      
      <PermissionList>
        {allPermissions.map((perm) => (
          <PermissionItem key={perm} disablePadding>
            <ListItemButton
              dense
              onClick={() => handleCheckboxChange(perm, !selectedPermissions.includes(perm))}
              disabled={isLoading}
            >
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={selectedPermissions.includes(perm)}
                  tabIndex={-1}
                  disableRipple
                  sx={{
                    color: '#8C80BF',
                    '&.Mui-checked': {
                      color: '#8C80BF',
                    },
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={perm}
                primaryTypographyProps={{
                  variant: 'body1',
                  fontFamily: 'Cairo, sans-serif'
                }}
              />
            </ListItemButton>
          </PermissionItem>
        ))}
      </PermissionList>
      
      <Typography
        variant="body2"
        sx={{
          mt: 1,
          textAlign: 'center',
          color: 'text.secondary',
          fontFamily: 'Cairo, sans-serif',
          fontWeight: 500
        }}
      >
        تم تحديد {selectedPermissions.length} من أصل {allPermissions.length} صلاحية
      </Typography>
    </>
  );
  
  // ==================== Render ====================
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="permissions-modal-title"
      aria-describedby="permissions-modal-description"
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
        fontFamily: 'Cairo, sans-serif',
      }}
    >
      <Paper
        sx={{
          width: { xs: '95%', sm: '80%', md: '600px' },
          maxHeight: '90vh',
          overflow: 'hidden',
          borderRadius: '12px',
          boxShadow: 24,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'inherit',
        }}
      >
        {isSaving && (
          <ProgressContainer>
            <LinearProgress color="secondary" />
          </ProgressContainer>
        )}
        
        {/* Header */}
        <GradientBox>
          <Typography
            variant="h6"
            component="h2"
            id="permissions-modal-title"
            sx={{
              fontFamily: 'Cairo, sans-serif',
              fontWeight: 700,
            }}
          >
            صلاحيات دور: {roleName}
          </Typography>
          <IconButton 
            onClick={onClose} 
            sx={{ color: 'white' }}
            disabled={isSaving}
          >
            <CloseIcon />
          </IconButton>
        </GradientBox>

        {/* Body */}
        <Box sx={{ p: 2, overflowY: 'auto', flex: 1, position: 'relative' }}>
          {isLoading || loading ? (
            renderLoading()
          ) : (
            <>
              {error && (
                <Typography
                  color="error"
                  sx={{
                    mb: 2,
                    textAlign: 'center',
                    fontFamily: 'Cairo, sans-serif',
                    fontWeight: 600,
                  }}
                >
                  خطأ: {error}
                </Typography>
              )}

              {allPermissions?.length > 0 ? (
                renderPermissionsList()
              ) : (
                renderEmpty()
              )}
            </>
          )}
        </Box>

        {/* Footer */}
        <Divider />
        <Box sx={{ 
          p: 2, 
          display: 'flex', 
          justifyContent: 'flex-end', 
          gap: 1,
          backgroundColor: '#f9f9f9'
        }}>
          <CancelButton
            variant="outlined"
            onClick={onClose}
            disabled={isSaving || isLoading}
            sx={{ minWidth: 100 }}
          >
            إلغاء
          </CancelButton>
          <StyledButton
            variant="contained"
            onClick={handleSave}
            disabled={isSaving || isLoading || allPermissions?.length === 0}
            sx={{ minWidth: 100 }}
          >
            {isSaving ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'حفظ'}
          </StyledButton>
        </Box>
      </Paper>
    </Modal>
  );
}