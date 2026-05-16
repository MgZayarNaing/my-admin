import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 React Router မှ navigate လုပ်ရန် ထည့်သွင်းခြင်း
import {
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Pagination,
    Typography,
    Avatar,
    CircularProgress,
    Alert,
    Button,
    Stack,
    TextField,
    InputAdornment,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Divider
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add'; // 👈 Add Icon အသစ်ထည့်သွင်းခြင်း
import { ENDPOINT, IMAGE_BASE_URL } from '../../../endpoints/endpoints';

const CastsList = () => {
    const navigate = useNavigate(); // 👈 Navigation လုပ်ဆောင်ရန် hook ကြေညာခြင်း

    // 📦 Core Data States
    const [casts, setCasts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 🔎 Search State
    const [searchQuery, setSearchQuery] = useState('');

    // 📄 Pagination States
    const [page, setPage] = useState(1);
    const rowsPerPage = 10; // Backend API limit အတိုင်း တစ်မျက်နှာလျှင် ၁၀ ခုနှုန်း
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    // 👁️ Detail Modal States
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedCast, setSelectedCast] = useState(null);

    // 🛠️ API Fetch Function
    const fetchCasts = useCallback(async (targetPage = 1, searchVal = '') => {
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");

            let url = `${ENDPOINT.CASTS.LIST}?page=${targetPage}&limit=${rowsPerPage}`;
            if (searchVal) {
                url += `&search=${encodeURIComponent(searchVal)}`;
            }

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'ဒေတာဆွဲယူရာတွင် အမှားအယွင်းရှိနေပါသည်။');
            }

            setCasts(data.results || []);

            const count = data.count || 0;
            setTotalCount(count);
            setTotalPages(Math.ceil(count / rowsPerPage) || 1);

        } catch (err) {
            setError(err.message);
            setCasts([]);
            setTotalCount(0);
        } finally {
            setLoading(false);
        }
    }, [rowsPerPage]);

    // ⏱️ Debounce Search & Pagination Combined Effect
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchCasts(page, searchQuery);
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [page, searchQuery, fetchCasts]);

    // 🔄 UI Pagination Handler
    const handleChangePage = (event, value) => {
        setPage(value);
    };

    // ℹ️ Action Handlers
    const handleOpenDetail = (cast) => {
        setSelectedCast(cast);
        setOpenDetail(true);
    };

    const handleCloseDetail = () => {
        setOpenDetail(false);
        setSelectedCast(null);
    };

    const handleEdit = (id) => {
        // Edit Page သို့ သွားရန် လမ်းကြောင်း (Route Path: edit/:id)
        navigate(`edit/${id}`);
    };

    const handleDelete = (id) => {
        console.log("Delete Cast ID:", id);
    };

    return (
        <Box sx={{ width: '100%', p: 1 }}>

            {/* 🔝 ခေါင်းစဉ်ပိုင်း၊ Search Bar နှင့် Create Button */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'stretch', sm: 'center' }}
                spacing={2}
                sx={{ mb: 3 }}
            >
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Casts Management
                    </Typography>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    <TextField
                        size="small"
                        placeholder="Search cast name..."
                        value={searchQuery}
                        onChange={(e) => {
                            setError(null);
                            setSearchQuery(e.target.value);
                            setPage(1);
                        }}
                        sx={{ width: { xs: '100%', sm: '250px' } }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" size="small" />
                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* ➕ Create Page သို့ သွားမည့် Button */}
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('create')} // 👈 Router path 'create' သို့ လမ်းကြောင်းပြောင်းခြင်း
                        sx={{ textTransform: 'none', borderRadius: '6px', fontWeight: 600 }}
                    >
                        Add New Cast
                    </Button>
                </Stack>
            </Stack>

            {/* ⚠️ Error Alert */}
            {error && (
                <Box sx={{ mb: 2 }}>
                    <Alert severity="error">{error}</Alert>
                </Box>
            )}

            {/* 📊 Data Table Area */}
            <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e2e8f0', borderRadius: '8px', position: 'relative' }}>

                {loading && casts.length === 0 && (
                    <Box sx={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        display: 'flex', justifyContent: 'center', alignItems: 'center',
                        bgcolor: 'rgba(255, 255, 255, 0.7)', zIndex: 2, minHeight: '200px'
                    }}>
                        <CircularProgress size={40} />
                    </Box>
                )}

                <Table aria-label="casts table">
                    <TableHead sx={{ bgcolor: 'action.hover' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 600, width: '120px' }}>Cast ID</TableCell>
                            <TableCell sx={{ fontWeight: 600, width: '100px' }}>Photo</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>Cast Name</TableCell>
                            <TableCell sx={{ fontWeight: 600, width: '280px' }}>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody sx={{ position: 'relative' }}>
                        {loading && casts.length > 0 && (
                            <Box sx={{
                                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                bgcolor: 'rgba(255, 255, 255, 0.4)', zIndex: 1,
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <CircularProgress size={30} />
                            </Box>
                        )}

                        {casts.length > 0 ? (
                            casts.map((row) => (
                                <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>

                                    {/* ၁။ Cast ID */}
                                    <TableCell sx={{ color: 'text.secondary', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                                        {row.id ? `${row.id.substring(0, 4)}...` : '-'}
                                    </TableCell>

                                    {/* ၂။ Photo */}
                                    <TableCell>
                                        <Avatar
                                            src={`${IMAGE_BASE_URL}${row.image}`}
                                            alt={row.cast}
                                            variant="rounded"
                                            sx={{ width: 45, height: 55, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
                                        />
                                    </TableCell>

                                    {/* ၃။ Cast Name */}
                                    <TableCell sx={{ fontWeight: 500, color: 'text.primary' }}>
                                        {row.cast}
                                    </TableCell>

                                    {/* ၄။ Action Buttons */}
                                    <TableCell>
                                        <Stack direction="row" spacing={1}>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="info"
                                                startIcon={<VisibilityIcon />}
                                                onClick={() => handleOpenDetail(row)}
                                                sx={{ textTransform: 'none', borderRadius: '6px' }}
                                            >
                                                Detail
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<EditIcon />}
                                                onClick={() => handleEdit(row.id)} // 👈 Edit Page သို့ သွားရန် ချိတ်ဆက်ခြင်း
                                                sx={{ textTransform: 'none', borderRadius: '6px' }}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="error"
                                                startIcon={<DeleteIcon />}
                                                onClick={() => handleDelete(row.id)}
                                                sx={{ textTransform: 'none', borderRadius: '6px' }}
                                            >
                                                Delete
                                            </Button>
                                        </Stack>
                                    </TableCell>

                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} align="center" sx={{ py: 5 }}>
                                    <Typography color="text.secondary">
                                        {loading ? 'ဒေတာများကို ဆွဲယူနေပါသည်...' : 'ရှာဖွေမှုနှင့် ကိုက်ညီသော ဒေတာမရှိပါ။'}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                {/* 🛠️ ၅။ အောက်ခြေပိုင်း - Total (ဘယ်ဘက်) နှင့် Pagination (ညာဘက်) */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                        width: '100%',
                        py: 2,
                        px: 3,
                        borderTop: '1px solid #e2e8f0',
                        bgcolor: 'background.paper'
                    }}
                >
                    {/* ဘယ်ဘက်ခြမ်း */}
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                        Showing {casts.length} of {totalCount} items
                    </Typography>

                    {/* ညာဘက်ခြမ်း */}
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handleChangePage}
                        color="primary"
                    />
                </Stack>
            </TableContainer>

            {/* 👁️ Cast Detail Dialog */}
            <Dialog
                open={openDetail}
                onClose={handleCloseDetail}
                maxWidth="xs"
                fullWidth
                PaperProps={{ sx: { borderRadius: '12px', p: 1 } }}
            >
                <DialogTitle sx={{ fontWeight: 700 }}>Cast Details</DialogTitle>
                <Divider />
                <DialogContent>
                    {selectedCast && (
                        <Stack alignItems="center" spacing={2} sx={{ my: 1 }}>
                            <Avatar
                                src={`${IMAGE_BASE_URL}${selectedCast.image}`}
                                alt={selectedCast.cast}
                                variant="rounded"
                                sx={{ width: 120, height: 150, boxShadow: '0 4px 10px rgba(0,0,0,0.15)', borderRadius: '8px' }}
                            />
                            <Box sx={{ width: '100%', mt: 2 }}>
                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                    FULL ID
                                </Typography>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace', bgcolor: 'action.hover', p: 1, borderRadius: '4px', mb: 2 }}>
                                    {selectedCast.id}
                                </Typography>

                                <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                                    NAME
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 600, px: 0.5 }}>
                                    {selectedCast.cast}
                                </Typography>
                            </Box>
                        </Stack>
                    )}
                </DialogContent>
                <Divider />
                <DialogActions>
                    <Button onClick={handleCloseDetail} variant="contained" color="inherit" sx={{ textTransform: 'none', borderRadius: '6px' }}>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
};

export default CastsList;