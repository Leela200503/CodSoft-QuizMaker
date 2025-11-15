import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, Plus, TrendingUp } from "lucide-react";

const Index = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header user={user} />
      
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Create & Take Quizzes
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Build interactive quizzes in minutes, challenge your friends, and track your progress.
            Join thousands of learners making education fun!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate(user ? "/create" : "/auth")}
              className="text-lg px-8"
            >
              <Plus className="mr-2 h-5 w-5" />
              Create Quiz
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/browse")}
              className="text-lg px-8"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Browse Quizzes
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Creation</h3>
            <p className="text-muted-foreground">
              Create custom quizzes with multiple-choice questions in just a few clicks
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Take Quizzes</h3>
            <p className="text-muted-foreground">
              Browse and take quizzes created by others, test your knowledge anytime
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
            <p className="text-muted-foreground">
              Get instant feedback and see detailed results after completing each quiz
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;