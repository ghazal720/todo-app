 import React, { useState, useContext } from 'react';
import FilterTabs from './FilterTabs';
import Card from '@mui/material/Card';
import AddTask from './AddTask';
import TaskItem from './TaskItem';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LanguageIcon from '@mui/icons-material/Language';
import { TodosContext } from './Context/TodosContext';
import './App.css';

export default function App() {
  const {
    filteredTodos,
    openDeleteDialog,
    openEditDialog,
    editTodo, setEditTodo,
    handleCloseDeleteDialog,
    handleCloseEditDialog,
    handleConfirmDelete,
    handleConfirmEdit
  } = useContext(TodosContext);

  
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('ar');

  const isEn = lang === 'en';
  
  // نصوص الواجهة المترجمة
  const titleText = isEn ? "🎯 My Todo List" : "🎯 قائمة مهامي";
  const deleteTitle = isEn ? "Confirm Delete" : "تأكيد حذف المهمة";
  const deleteText = isEn ? "Are you sure?" : "هل أنت متأكد أنك تريد حذف هذه المهمة؟";
  const cancelText = isEn ? "Cancel" : "إلغاء";
  const deleteBtnText = isEn ? "Delete" : "حذف";
  const editTitle = isEn ? "Edit Task" : "تعديل المهمة";
  const saveText = isEn ? "Save" : "حفظ التعديل";

  // الألوان الأساسية للثيم 
  const appBg = darkMode ? "#0F172A" : "#F8FAFC";
  const cardBg = darkMode ? "#1E293B" : "#FFFFFF";
  const textColor = darkMode ? "#F8FAFC" : "#1E293B";

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: appBg, padding: "20px" }}>
      <Card dir={isEn ? "ltr" : "rtl"} style={{ width: "500px", padding: "30px", borderRadius: "20px", backgroundColor: cardBg, color: textColor, display: "flex", flexDirection: "column", gap: "20px" }}>
        
        {/* الهيدر وزر تغيير اللغة والمظهر */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ fontSize: "24px", margin: "0" }}>{titleText}</h1>
          <div style={{ display: "flex", gap: "5px" }}>
            <IconButton onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} style={{ color: textColor }}>
              <LanguageIcon />
              <span style={{ fontSize: "12px", marginLeft: "4px" }}>{isEn ? 'AR' : 'EN'}</span>
            </IconButton>
            <IconButton onClick={() => setDarkMode(!darkMode)} style={{ color: darkMode ? "#FBBF24" : "#64748B" }}>
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </div>
        </div>


        <AddTask darkMode={darkMode} lang={lang} />
        <FilterTabs darkMode={darkMode} lang={lang}/>
        
        {/* قائمة المهام */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "10px" }}>
          {filteredTodos.map((todo) => (
            <TaskItem key={todo._id} todo={todo} darkMode={darkMode} themeStyles={{}} />
          ))}
        </div>

        {/* ديالوج الحذف */}
        <Dialog open={openDeleteDialog} onClose={handleCloseDeleteDialog}>
          <DialogTitle>{deleteTitle}</DialogTitle>
          <DialogContent>
            <DialogContentText>{deleteText}</DialogContentText>
              </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDeleteDialog}>{cancelText}</Button>
            <Button onClick={handleConfirmDelete} color="error" variant="contained">{deleteBtnText}</Button>
          </DialogActions>
        </Dialog>

        {/* ديالوج التعديل */}
        <Dialog open={openEditDialog} onClose={handleCloseEditDialog}>
          <DialogTitle>{editTitle}</DialogTitle>
          <DialogContent style={{ display: "flex", flexDirection: "column", gap: "15px", pt: 2, width: "300px" }}>
            <TextField
              value={editTodo?.name || ""}
              onChange={(e) => setEditTodo({ ...editTodo, name: e.target.value })}
              fullWidth
              variant="outlined"
              style={{ marginTop: "10px" }}
            />
            <TextField
              value={editTodo?.Details || ""}
              onChange={(e) => setEditTodo({ ...editTodo, Details: e.target.value })}
              fullWidth
              variant="outlined"
              multiline
              rows={2}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseEditDialog}>{cancelText}</Button>
            <Button onClick={handleConfirmEdit} variant="contained">{saveText}</Button>
          </DialogActions>
        </Dialog>

      </Card>
    </div>
  );
}