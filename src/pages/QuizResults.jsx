import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, Home, RotateCcw } from "lucide-react";

const QuizResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { quizId } = useParams();
  const { score, totalQuestions, answers, questions } = location.state || {};

  if (!score && score !== 0) {
    navigate("/browse");
    return null;
  }

  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage >= 90) return { title: "Outstanding! 🎉", message: "You're a quiz master!" };
    if (percentage >= 70) return { title: "Great Job! 👏", message: "You did really well!" };
    if (percentage >= 50) return { title: "Good Effort! 💪", message: "Keep practicing!" };
    return { title: "Keep Learning! 📚", message: "Practice makes perfect!" };
  };

  const result = getResultMessage();

  return (
    <div className="min-h-screen bg-gradient-hero py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card className="shadow-card mb-6 text-center">
          <CardHeader>
            <CardTitle className="text-3xl mb-2">{result.title}</CardTitle>
            <CardDescription className="text-lg">{result.message}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                {score}/{totalQuestions}
              </div>
              <p className="text-xl text-muted-foreground">
                {percentage}% Correct
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => navigate(`/quiz/${quizId}`)}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake Quiz
              </Button>
              <Button onClick={() => navigate("/browse")}>
                <Home className="mr-2 h-4 w-4" />
                Browse More
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-4">Answer Review</h2>
          {questions?.map((question, index) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correct_answer;

            return (
              <Card key={question.id} className={isCorrect ? "border-green-500/50" : "border-red-500/50"}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    )}
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">
                        Question {index + 1}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {question.question_text}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {!isCorrect && userAnswer && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                        <p className="text-sm font-medium text-red-600 dark:text-red-400">
                          Your answer: {userAnswer}. {question[`option_${userAnswer.toLowerCase()}`]}
                        </p>
                      </div>
                    )}
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-sm font-medium text-green-600 dark:text-green-400">
                        Correct answer: {question.correct_answer}. {question[`option_${question.correct_answer.toLowerCase()}`]}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizResults;