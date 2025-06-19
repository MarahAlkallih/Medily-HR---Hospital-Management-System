import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    getSalaryOverview,
    resetStatus,
} from "../../features/salary/SalarySlice";
import {
    CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Box,
} from "@mui/material";
import { toast } from "react-toastify";

const SalaryTable = () => {
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.salary);

    useEffect(() => {
        dispatch(getSalaryOverview());
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(resetStatus());
        }
    }, [error, dispatch]);

    const formatJson = (jsonString) => {
        try {
            const parsed = JSON.parse(jsonString);
            return Object.entries(parsed)
                .map(([key, value]) => `${key}: ${value} ل.س`)
                .join("، ");
        } catch (e) {
            return "-";
        }
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("ar-EG", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <Box p={3} dir="rtl">
            <Typography variant="h5" mb={3} fontWeight="bold">
                جدول الرواتب
            </Typography>

            {loading ? (
                <Box display="flex" justifyContent="center" mt={5}>
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={4}>
                    <Table>
                        <TableHead sx={{ backgroundColor: "#f0f0f0" }}>
                            <TableRow>
                                <TableCell align="right"><strong>#</strong></TableCell>
                                <TableCell align="right"><strong>رقم الموظف</strong></TableCell>
                                <TableCell align="right"><strong>البدلات</strong></TableCell>
                                <TableCell align="right"><strong>الخصومات</strong></TableCell>
                                <TableCell align="right"><strong>الراتب الصافي</strong></TableCell>
                                <TableCell align="right"><strong>الشهر</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data?.map((salary, index) => (
                                <TableRow key={salary.id || index}>
                                    <TableCell align="right">{index + 1}</TableCell>
                                    <TableCell align="right">{salary.employee_id}</TableCell>
                                    <TableCell align="right">{formatJson(salary.allowances)}</TableCell>
                                    <TableCell align="right">{formatJson(salary.deductions)}</TableCell>
                                    <TableCell align="right">{salary.final_value} ل.س</TableCell>
                                    <TableCell align="right">{formatDate(salary.month)}</TableCell>
                                </TableRow>
                            ))}
                            {data?.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} align="center">
                                        لا توجد بيانات رواتب حالياً.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default SalaryTable;
