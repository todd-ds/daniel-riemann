import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export interface ArticleData {
  category: string;
  title: string;
  summary: string;
  content: string[];
  imageUrl?: string;
}

interface ArticleModalProps {
  article: ArticleData | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ArticleModal({ article, isOpen, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl bg-[#FFFDF9] border-[#CDBFB2] p-8 sm:p-10 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left space-y-3">
          <span className="eyebrow-label text-xs tracking-[0.2em]">
            {article.category}
          </span>
          <DialogTitle className="font-serif text-3xl sm:text-4xl text-[#1F1B18] font-medium leading-[1.1]">
            {article.title}
          </DialogTitle>
          <DialogDescription className="text-base text-[#6B625A] italic border-b border-[#E6DCD0] pb-4">
            {article.summary}
          </DialogDescription>
        </DialogHeader>

        {article.imageUrl && (
          <div className="my-4 rounded-xl overflow-hidden aspect-[16/9] border border-[#E6DCD0]">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-4 text-[17px] text-[#4A433D] leading-relaxed pt-2">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#E6DCD0] flex justify-between items-center text-sm text-[#6B625A]">
          <span>Daniel Riemann · Sydney</span>
          <button
            onClick={onClose}
            className="text-[#9A4A5E] font-medium hover:underline cursor-pointer"
          >
            Close article
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
