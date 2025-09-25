import React from "react";
import { IconButton, Card, CardContent, Typography } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import type { Student } from "../students/types";

interface Props {
  student: Student;
  onEdit: (s: Student) => void;
  onDelete: (id: number) => void;
}

const StudentItem: React.FC<Props> = ({ student, onEdit, onDelete }) => {
  return (
    <Card className="mb-3 shadow-sm">
      <CardContent className="flex justify-between items-center">
        <div>
          <Typography variant="h6">{student.name}</Typography>
          <Typography color="textSecondary">
            Age: {student.age} | Grade: {student.grade}
          </Typography>
        </div>
        <div>
          <IconButton color="primary" onClick={() => onEdit(student)}>
            <Edit />
          </IconButton>
          <IconButton color="error" onClick={() => onDelete(student.id!)}>
            <Delete />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentItem;
