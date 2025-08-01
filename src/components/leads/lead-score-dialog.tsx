'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { ScoreLeadOutput } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface LeadScoreDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  scoreData: ScoreLeadOutput;
}

export function LeadScoreDialog({ isOpen, setIsOpen, scoreData }: LeadScoreDialogProps) {
  const scorePercentage = Math.round(scoreData.score * 100);
  const router = useRouter();

  const getBadgeVariant = (score: number) => {
    if (score > 70) return 'success';
    if (score > 40) return 'warning';
    return 'destructive';
  };
  
  const badgeColors = {
    success: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
    destructive: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800'
  }

  const variant = getBadgeVariant(scorePercentage);

  const handleClose = () => {
    setIsOpen(false);
    // Force a refresh to show the new lead in the table
    router.refresh(); 
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI Lead Score</DialogTitle>
          <DialogDescription>
            This lead's conversion probability based on the provided data.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium">Likelihood to Convert</span>
            <Badge variant="outline" className={badgeColors[variant]}>
              {scorePercentage}%
            </Badge>
          </div>
          <Progress value={scorePercentage} className="h-3" />
          <div>
            <h4 className="font-medium mb-2">Reasoning</h4>
            <p className="text-sm text-muted-foreground p-3 bg-muted/50 rounded-md border">
              {scoreData.reason}
            </p>
          </div>
        </div>
        <DialogFooter>
            <Button onClick={handleClose}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
