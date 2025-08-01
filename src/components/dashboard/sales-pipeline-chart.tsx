'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Deal } from '@/lib/types';

interface SalesPipelineChartProps {
    deals: Deal[];
}

export function SalesPipelineChart({ deals }: SalesPipelineChartProps) {
  const chartData = [
    { name: 'New', value: deals.filter(d => d.stage === 'New').length },
    { name: 'Demo', value: deals.filter(d => d.stage === 'Demo').length },
    { name: 'Proposal', value: deals.filter(d => d.stage === 'Proposal').length },
    { name: 'Won', value: deals.filter(d => d.stage === 'Won').length },
    { name: 'Lost', value: deals.filter(d => d.stage === 'Lost').length },
  ];

  return (
    <Card className="shadow-sm">
        <CardHeader>
            <CardTitle>Sales Pipeline</CardTitle>
            <CardDescription>An overview of deals in each stage.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                        <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                        <Tooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            contentStyle={{
                                background: 'hsl(var(--background))',
                                border: '1px solid hsl(var(--border))',
                                borderRadius: 'var(--radius)',
                            }}
                        />
                        <Legend wrapperStyle={{ fontSize: '14px' }} />
                        <Bar dataKey="value" name="Deals" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </CardContent>
    </Card>
  );
}
