import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import type { Lead } from '@/lib/types';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"

interface LeadsTableProps {
  leads: Lead[];
  onRemoveLead: (leadId: string) => void;
}

const stageColors: Record<Lead['stage'], string> = {
    new: 'bg-blue-500',
    contacted: 'bg-yellow-500',
    qualified: 'bg-green-500',
    lost: 'bg-red-500',
    won: 'bg-purple-500',
}

export function LeadsTable({ leads, onRemoveLead }: LeadsTableProps) {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="w-[50px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id}>
              <TableCell>
                <div className="font-medium">{lead.full_name}</div>
                <div className="text-sm text-muted-foreground">{lead.email}</div>
              </TableCell>
              <TableCell>{lead.company}</TableCell>
              <TableCell>
                <Badge className={`${stageColors[lead.stage]} text-white`}>{lead.stage}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={lead.assigned_to.avatarUrl} alt={lead.assigned_to.name} />
                    <AvatarFallback>{lead.assigned_to.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{lead.assigned_to.name}</span>
                </div>
              </TableCell>
              <TableCell>{format(lead.created_at, 'PP')}</TableCell>
              <TableCell>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={() => onRemoveLead(lead.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Remove</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Remove Lead</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
