import { CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface SkatingRecommendationProps {
  isGoodForSkating: boolean;
  reason: string;
}

export function SkatingRecommendation({ isGoodForSkating, reason }: SkatingRecommendationProps) {
  return (
    <Card
      className={`border-4 shadow-graffiti ${
        isGoodForSkating
          ? 'bg-success/20 border-success'
          : 'bg-destructive/20 border-destructive'
      }`}
    >
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div
            className={`flex-shrink-0 w-14 h-14 border-4 flex items-center justify-center shadow-graffiti-sm ${
              isGoodForSkating 
                ? 'bg-success border-foreground/30' 
                : 'bg-destructive border-foreground/30'
            }`}
          >
            {isGoodForSkating ? (
              <CheckCircle2 className="w-8 h-8 text-success-foreground" />
            ) : (
              <XCircle className="w-8 h-8 text-destructive-foreground" />
            )}
          </div>
          <div className="flex-1 space-y-1">
            <h3
              className={`text-2xl font-black uppercase tracking-wide text-stencil ${
                isGoodForSkating ? 'text-success' : 'text-destructive'
              }`}
            >
              {isGoodForSkating ? 'Good for Skating!' : 'Not Ideal for Skating'}
            </h3>
            <p className="text-foreground font-semibold">{reason}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
