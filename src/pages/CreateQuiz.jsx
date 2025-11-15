import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A" },
  ]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", optionA: "", optionB: "", optionC: "", optionD: "", correctAnswer: "A" },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validation
      if (!title.trim()) {
        throw new Error("Quiz title is required");
      }

      const incompleteQuestion = questions.find(
        (q) => !q.questionText.trim() || !q.optionA.trim() || !q.optionB.trim() || 
               !q.optionC.trim() || !q.optionD.trim()
      );

      if (incompleteQuestion) {
        throw new Error("All question fields must be filled");
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Create quiz
      const { data: quiz, error: quizError } = await supabase
        .from("quizzes")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          creator_id: user.id,
        })
        .select()
        .single();

      if (quizError) throw quizError;

      // Insert questions
      const questionsData = questions.map((q, index) => ({
        quiz_id: quiz.id,
        question_text: q.questionText.trim(),
        option_a: q.optionA.trim(),
        option_b: q.optionB.trim(),
        option_c: q.optionC.trim(),
        option_d: q.optionD.trim(),
        correct_answer: q.correctAnswer,
        order_index: index,
      }));

      const { error: questionsError } = await supabase
        .from("questions")
        .insert(questionsData);

      if (questionsError) throw questionsError;

      toast({
        title: "Success!",
        description: "Your quiz has been created.",
      });

      navigate("/browse");
    } catch (error) {
      toast({
        title: "Error",
        description: error.message || "Failed to create quiz",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Create New Quiz</h1>
            <p className="text-muted-foreground">Build an engaging quiz with multiple-choice questions</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quiz Details</CardTitle>
                <CardDescription>Basic information about your quiz</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Quiz Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., World History Quiz"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of what this quiz covers..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {questions.map((question, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Question {index + 1}</CardTitle>
                    {questions.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuestion(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Question Text *</Label>
                    <Input
                      placeholder="Enter your question..."
                      value={question.questionText}
                      onChange={(e) => updateQuestion(index, "questionText", e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Option A *</Label>
                      <Input
                        placeholder="First option"
                        value={question.optionA}
                        onChange={(e) => updateQuestion(index, "optionA", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Option B *</Label>
                      <Input
                        placeholder="Second option"
                        value={question.optionB}
                        onChange={(e) => updateQuestion(index, "optionB", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Option C *</Label>
                      <Input
                        placeholder="Third option"
                        value={question.optionC}
                        onChange={(e) => updateQuestion(index, "optionC", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Option D *</Label>
                      <Input
                        placeholder="Fourth option"
                        value={question.optionD}
                        onChange={(e) => updateQuestion(index, "optionD", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Correct Answer *</Label>
                    <Select
                      value={question.correctAnswer}
                      onValueChange={(value) => updateQuestion(index, "correctAnswer", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A">Option A</SelectItem>
                        <SelectItem value="B">Option B</SelectItem>
                        <SelectItem value="C">Option C</SelectItem>
                        <SelectItem value="D">Option D</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={addQuestion}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Question
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1"
              >
                {loading ? "Creating..." : "Create Quiz"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default CreateQuiz;