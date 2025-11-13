'use client';

import { useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { handleConsultationRequest, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, AlertTriangle, Loader2, Sparkles } from 'lucide-react';
import { Label } from '../ui/label';

const initialState: FormState = {
  message: '',
  isError: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Personalize My Request
        </>
      )}
    </Button>
  );
}

export function ConsultationForm() {
  const [state, formAction] = useFormState(handleConsultationRequest, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.timestamp) {
      if (state.isError) {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <section id="consultation" className="w-full py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <Card className="shadow-2xl">
            <form action={formAction}>
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold font-headline">Request a Consultation</CardTitle>
                <CardDescription className="text-lg">
                  Describe your business needs, and our AI will generate a personalized consultation request to fast-track your inquiry.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessNeeds" className="text-base">Your Business Needs</Label>
                  <Textarea
                    id="businessNeeds"
                    name="businessNeeds"
                    placeholder="e.g., 'We are a financial services company looking to migrate our on-premise data warehouse to a secure and scalable cloud solution. We need high-performance computing for risk analysis and compliance with GDPR and CCPA regulations...'"
                    className="min-h-[150px] text-base"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col">
                <SubmitButton />
              </CardFooter>
            </form>
            
            {state.message && state.timestamp && (
              <div className="p-6 border-t">
                {state.isError ? (
                  <div className="flex items-center gap-3 text-destructive">
                    <AlertTriangle className="h-5 w-5" />
                    <p>{state.message}</p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-3 text-green-600 mb-4">
                      <CheckCircle className="h-5 w-5" />
                      <p className="font-semibold">{state.message}</p>
                    </div>
                    <Card className="bg-background">
                      <CardHeader>
                        <CardTitle className="text-xl font-headline">Your Generated Request</CardTitle>
                        <CardDescription>
                          This has been sent to our team. We will be in touch shortly.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <blockquote className="border-l-2 pl-6 italic text-muted-foreground">
                          {state.personalizedRequest}
                        </blockquote>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
