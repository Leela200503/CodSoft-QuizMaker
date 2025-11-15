import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { BookOpen, User } from "lucide-react";

export const QuizCard = ({ id, title, description, creatorUsername, questionCount }) => {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-card transition-all duration-300 hover:scale-[1.02]">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && (
          <CardDescription className="line-clamp-2">{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            <span>{creatorUsername}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{questionCount} questions</span>
          </div>
        </div>
        <Button
          onClick={() => navigate(`/quiz/${id}`)}
          className="w-full"
        >
          Start Quiz
        </Button>
      </CardContent>
    </Card>
  );
};