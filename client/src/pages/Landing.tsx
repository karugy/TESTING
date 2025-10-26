import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ShoppingBag, CheckCircle, Users, Smartphone, LogIn } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold" data-testid="text-landing-title">
              ShopList
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              onClick={() => {
                console.log('Login triggered'); // todo: remove mock functionality
                window.location.href = "/api/login";
              }}
              data-testid="button-login"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-6" data-testid="text-hero-title">
            Smart Shopping Made Simple
          </h2>
          <p className="text-xl text-muted-foreground mb-8" data-testid="text-hero-description">
            Organize your shopping with categories, never forget an item again, and make grocery trips efficient and stress-free.
          </p>
          <Button 
            size="lg" 
            onClick={() => {
              console.log('Get started triggered'); // todo: remove mock functionality
              window.location.href = "/api/login";
            }}
            data-testid="button-get-started"
          >
            Get Started Free
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Why Choose ShopList?</h3>
          <p className="text-lg text-muted-foreground">
            Everything you need for organized, efficient shopping
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover-elevate" data-testid="card-feature-categories">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Smart Categories</CardTitle>
              </div>
              <CardDescription>
                Organize items by Protein, Groceries, Vegetables, and Fruits for faster shopping
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                  Protein
                </Badge>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  Groceries
                </Badge>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Vegetables
                </Badge>
                <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                  Fruits
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-feature-tracking">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Progress Tracking</CardTitle>
              </div>
              <CardDescription>
                Check off items as you shop and see your progress in real-time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate" data-testid="card-feature-mobile">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Mobile Optimized</CardTitle>
              </div>
              <CardDescription>
                Perfect for use while shopping with large touch targets and clean design
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate" data-testid="card-feature-personal">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Personal Lists</CardTitle>
              </div>
              <CardDescription>
                Your shopping lists are private and synced across all your devices
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate" data-testid="card-feature-instant">
            <CardHeader>
              <CardTitle>Instant Add</CardTitle>
              <CardDescription>
                Quickly add items with our floating action button - no complex forms
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate" data-testid="card-feature-edit">
            <CardHeader>
              <CardTitle>Easy Editing</CardTitle>
              <CardDescription>
                Update, delete, or move items between categories with simple taps
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center border-t">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Shopping?</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users who have made their grocery trips more efficient with ShopList.
          </p>
          <Button 
            size="lg" 
            onClick={() => {
              console.log('Start shopping triggered'); // todo: remove mock functionality
              window.location.href = "/api/login";
            }}
            data-testid="button-start-shopping"
          >
            Start Shopping Smarter
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 ShopList. Making shopping lists simple and efficient.</p>
        </div>
      </footer>
    </div>
  );
}