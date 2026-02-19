import { useWeatherCheck } from './hooks/useQueries';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { SkatingRecommendation } from './components/SkatingRecommendation';
import { WeatherDetails } from './components/WeatherDetails';
import { CloudRain, Loader2 } from 'lucide-react';

function App() {
  const { data: weatherData, refetch, isLoading, isError, error } = useWeatherCheck();

  const handleCheckWeather = () => {
    console.log('Check weather button clicked');
    refetch();
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundImage: 'url(/assets/generated/skatepark-bg.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="border-b-4 border-primary/40 backdrop-blur-md bg-card/60 sticky top-0 z-20 shadow-graffiti-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border-4 border-foreground/30 bg-primary flex items-center justify-center shadow-graffiti-sm">
                <CloudRain className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tight uppercase text-stencil text-primary">
                  Skate Weather Glasgow
                </h1>
                <p className="text-sm text-accent font-bold uppercase tracking-wide">
                  Moodiesburn skating conditions
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="card-graffiti">
              <CardHeader className="text-center space-y-2">
                <CardTitle className="text-4xl font-black uppercase tracking-wide text-stencil">
                  Check Skating Conditions
                </CardTitle>
                <p className="text-muted-foreground font-semibold">
                  Get instant weather updates for your skating session
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center">
                  <Button
                    onClick={handleCheckWeather}
                    disabled={isLoading}
                    size="lg"
                    className="btn-graffiti text-xl px-10 py-7 h-auto"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                        Checking Weather...
                      </>
                    ) : (
                      'Check Weather Now'
                    )}
                  </Button>
                </div>

                {isError && (
                  <div className="p-4 border-4 border-destructive bg-destructive/20 text-center shadow-graffiti-sm">
                    <p className="text-destructive font-black uppercase tracking-wide text-stencil mb-2">
                      Unable to fetch weather data
                    </p>
                    <p className="text-destructive/80 text-sm font-semibold">
                      {error instanceof Error ? error.message : 'Please try again'}
                    </p>
                  </div>
                )}

                {weatherData && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <SkatingRecommendation
                      isGoodForSkating={weatherData.isGoodForSkating}
                      reason={weatherData.reason}
                    />
                    <WeatherDetails weather={weatherData.weather} />
                  </div>
                )}

                {!weatherData && !isLoading && !isError && (
                  <div className="text-center py-8 text-muted-foreground font-semibold">
                    <p>Click the button above to check current skating conditions</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>

        <footer className="border-t-4 border-accent/40 mt-auto backdrop-blur-md bg-card/60">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-sm text-muted-foreground font-semibold">
              <p>
                © {new Date().getFullYear()} · Built with ❤️ using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== 'undefined' ? window.location.hostname : 'skate-weather-glasgow'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-accent hover:text-primary transition-colors underline underline-offset-4"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
