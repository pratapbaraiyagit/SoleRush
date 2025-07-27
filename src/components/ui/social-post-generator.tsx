"use client";

import { useState } from 'react';
import { Sparkles, Loader2, Copy } from 'lucide-react';
import { suggestSocialPost } from '@/ai/flows/suggest-social-post';
import { getImageDataUri } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import type { Shoe } from '@/lib/types';
import Image from 'next/image';

interface SocialPostGeneratorProps {
  shoe: Shoe;
}

export function SocialPostGenerator({ shoe }: SocialPostGeneratorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<{ description: string; hashtags: string } | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setSuggestion(null);

    try {
      const photoDataUri = await getImageDataUri(shoe.imageUrl);
      
      const result = await suggestSocialPost({
        shoeName: shoe.name,
        releaseDate: shoe.releaseDate,
        photoDataUri: photoDataUri,
      });

      if (result) {
        setSuggestion(result);
      } else {
        throw new Error('AI did not return a suggestion.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error generating suggestion',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: 'Copied to clipboard!',
        description: `${field} has been copied.`,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Button
        size="sm"
        className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-primary/80 hover:bg-primary"
        onClick={() => setIsOpen(true)}
      >
        <Sparkles className="w-4 h-4 mr-2" />
        AI Suggest
      </Button>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-primary w-5 h-5"/>
            AI Social Post Generator
          </DialogTitle>
          <DialogDescription>
            Generate an engaging Instagram post for the <span className='font-bold text-primary-foreground'>{shoe.name}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
                <Image 
                    src={shoe.imageUrl}
                    alt={shoe.name}
                    width={300}
                    height={300}
                    className="rounded-lg w-full"
                    data-ai-hint="shoe"
                />
            </div>
            <div>
                {isLoading && (
                    <div className="flex items-center justify-center h-full flex-col gap-4">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground">Generating brilliance...</p>
                    </div>
                )}
                {suggestion && !isLoading && (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-primary-foreground">Description</h4>
                                <Button variant="ghost" size="icon" onClick={() => copyToClipboard(suggestion.description, 'Description')}>
                                    <Copy className="h-4 w-4"/>
                                </Button>
                            </div>
                            <p className="text-sm bg-muted/50 p-3 rounded-md max-h-32 overflow-y-auto">{suggestion.description}</p>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-primary-foreground">Hashtags</h4>
                                <Button variant="ghost" size="icon" onClick={() => copyToClipboard(suggestion.hashtags, 'Hashtags')}>
                                    <Copy className="h-4 w-4"/>
                                </Button>
                            </div>
                            <p className="text-sm bg-muted/50 p-3 rounded-md text-primary">{suggestion.hashtags}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
            ) : suggestion ? 'Regenerate' : 'Generate'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
