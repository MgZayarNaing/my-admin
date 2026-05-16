import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
    CircularProgress,
    IconButton
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import { ENDPOINT } from '../../../endpoints/endpoints';

const CastsCreate = () => {
    const navigate = useNavigate();

    // 📝 Form States
    const [castName, setCastName] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    // ⚙️ Status States
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    // 📸 Handling Image Selection / Drop
    const handleFileChange = (file) => {
        if (file && file.type.startsWith('image/')) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
            setError(null);
        } else {
            setError('ကျေးဇူးပြု၍ Image ဖိုင်အမျိုးအစားကိုသာ ရွေးချယ်ပေးပါ။');
        }
    };

    // 🖱️ Drag and Drop Handlers
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    // 🗑️ Remove Image Handler
    const handleRemoveImage = (e) => {
        e.preventDefault();
        e.stopPropagation(); // Label တက်မလာစေရန်
        setImageFile(null);
        setImagePreview(null);
    };

    // 🚀 Form Submit Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!castName.trim()) {
            setError("Cast Name ဖြည့်စွက်ရန် လိုအပ်ပါသည်။");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("token");
            
            const formData = new FormData();
            formData.append('cast', castName);
            if (imageFile) {
                formData.append('image', imageFile);
            }

            const response = await fetch(ENDPOINT.CASTS.CREATE, {
                method: 'POST',
                headers: {
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                if (data.cast && Array.isArray(data.cast)) {
                    throw new Error(`Cast field: ${data.cast[0]}`);
                } else if (data.image && Array.isArray(data.image)) {
                    throw new Error(`Image field: ${data.image[0]}`);
                }
                throw new Error(data.detail || 'ဒေတာသိမ်းဆည်းရာတွင် အမှားအယွင်းရှိနေပါသည်။');
            }

            navigate('/casts');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ width: '100%', p: { xs: 1, sm: 3 }, maxWidth: '750px', mx: 'auto' }}>
            
            {/* 🔝 Back Button & Title */}
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 4 }}>
                <Button 
                    variant="text" 
                    color="inherit" 
                    startIcon={<ArrowBackIcon />} 
                    onClick={() => navigate(-1)}
                    sx={{ textTransform: 'none', fontWeight: 600, color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                >
                    Back
                </Button>
                <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.5px', color: '#1e293b' }}>
                    Create New Cast
                </Typography>
            </Stack>

            {/* ⚠️ Error Message Box */}
            {error && (
                <Box sx={{ mb: 3 }}>
                    <Alert severity="error" variant="soft" onClose={() => setError(null)} sx={{ borderRadius: '8px', fontWeight: 500 }}>
                        {error}
                    </Alert>
                </Box>
            )}

            {/* 📝 Main Form Section */}
            <Paper 
                component="form" 
                onSubmit={handleSubmit} 
                sx={{ 
                    p: { xs: 3, sm: 4 }, 
                    borderRadius: '16px', 
                    border: '1px solid #e2e8f0', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
                    bgcolor: '#ffffff'
                }}
            >
                <Stack spacing={4}>
                    
                    {/* Input: Cast Name */}
                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#334155', fontSize: '0.875rem' }}>
                            Cast Name <Box component="span" sx={{ color: 'error.main' }}>*</Box>
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="e.g. Robert Downey Jr."
                            value={castName}
                            onChange={(e) => setCastName(e.target.value)}
                            disabled={loading}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '10px',
                                    transition: 'all 0.2s',
                                    '&:hover': { bgcolor: '#f8fafc' },
                                    '&.Mui-focused': { bgcolor: '#ffffff' }
                                }
                            }}
                        />
                    </Box>

                    {/* Input: Cast Photo (Full Cover, No Icons, Text Only) */}
                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#334155', fontSize: '0.875rem' }}>
                            Cast Photo
                        </Typography>
                        
                        <Box
                            onDragEnter={handleDrag}
                            onDragOver={handleDrag}
                            onDragLeave={handleDrag}
                            onDrop={handleDrop}
                            component="label"
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '100%',
                                height: '340px',
                                boxSizing: 'border-box',
                                border: imagePreview ? '1px solid #cbd5e1' : '2px dashed #cbd5e1',
                                borderColor: dragActive ? 'primary.main' : '#cbd5e1',
                                bgcolor: dragActive ? 'action.hover' : '#f8fafc',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease-in-out',
                                position: 'relative',
                                overflow: 'hidden', 
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    '& .image-overlay': { opacity: 1 } 
                                }
                            }}
                        >
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) => handleFileChange(e.target.files[0])}
                                disabled={loading}
                            />

                            {imagePreview ? (
                                <>
                                    {/* 🖼️ ပုံကို ဘောင်အပြည့် ကားပေးထားပါတယ် */}
                                    <Box
                                        component="img"
                                        src={imagePreview}
                                        alt="Preview"
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover', 
                                        }}
                                    />

                                    {/* 🖤 Hover Overlay - အိုင်ကွန်မပါ၊ စာသားသက်သက်သာ */}
                                    <Box
                                        className="image-overlay"
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            bgcolor: 'rgba(0, 0, 0, 0.4)', 
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            opacity: 0, 
                                            transition: 'opacity 0.2s ease',
                                        }}
                                    >
                                        <Typography variant="body2" sx={{ color: '#ffffff', fontWeight: 600, bgcolor: 'rgba(0,0,0,0.7)', px: 2.5, py: 1.2, borderRadius: '20px' }}>
                                            ပုံအသစ်လဲရန် နှိပ်ပါ သို့မဟုတ် ဆွဲထည့်ပါ
                                        </Typography>
                                    </Box>

                                    {/* 🗑️ Quick Delete Button */}
                                    <IconButton
                                        size="small"
                                        onClick={handleRemoveImage}
                                        sx={{
                                            position: 'absolute',
                                            top: 12,
                                            right: 12,
                                            bgcolor: '#ef4444',
                                            color: '#ffffff',
                                            zIndex: 3,
                                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2)',
                                            '&:hover': { bgcolor: '#dc2626' }
                                        }}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </>
                            ) : (
                                /* 📥 ပုံမရှိသေးခင် ပြသမည့် အခြေအနေ (Icon မပါ၊ စာသားသီးသန့်) */
                                <Stack alignItems="center" spacing={1} sx={{ p: 3 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b' }}>
                                        ဓာတ်ပုံတင်ရန် ဤနေရာသို့ <Box component="span" sx={{ color: 'primary.main', textDecoration: 'underline' }}>Browse</Box> လုပ်ပါ
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        သို့မဟုတ် ပုံကို ဤနေရာသို့ ဆွဲထည့်နိုင်သည်
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: '#94a3b8', bgcolor: '#e2e8f0', px: 1.5, py: 0.5, borderRadius: '20px', fontWeight: 500, mt: 1 }}>
                                        PNG, JPG, WEBP
                                    </Typography>
                                </Stack>
                            )}
                        </Box>
                    </Box>

                    {/* 🛠️ Bottom Actions Buttons */}
                    <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 2, borderTop: '1px solid #f1f5f9' }}>
                        <Button
                            variant="text"
                            color="inherit"
                            onClick={() => navigate(-1)}
                            disabled={loading}
                            sx={{ textTransform: 'none', borderRadius: '10px', fontWeight: 600, px: 3, color: '#64748b', '&:hover': { bgcolor: '#f1f5f9' } }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                            disabled={loading}
                            sx={{ 
                                textTransform: 'none', 
                                borderRadius: '10px', 
                                px: 4, 
                                py: 1,
                                fontWeight: 600,
                                boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            {loading ? 'Saving...' : 'Save Cast'}
                        </Button>
                    </Stack>

                </Stack>
            </Paper>
        </Box>
    );
};

export default CastsCreate;