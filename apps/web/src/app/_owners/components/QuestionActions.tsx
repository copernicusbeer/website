'use client';

import { IconArrowsShuffle, IconCheck, IconShare } from '@tabler/icons-react';
import { useState } from 'react';

import LABEL_CODES from '@/app/_content/data/labelCodes';
import Button from '@/app/_ui/components/Button/Button';
import Input from '@/app/_ui/components/Input/Input';

interface Props {
  code: string;
  question: string;
  random: string;
  share: string;
  copied: string;
  copy: string;
}

const QuestionActions = ({
  code,
  question,
  random,
  share,
  copied,
  copy
}: Props) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  const shuffle = () => {
    const others = LABEL_CODES.filter((entry) => entry.code !== code);
    const next = others[Math.floor(Math.random() * others.length)];

    window.location.assign('../qr' + next.code + '/');
  };

  const shareQuestion = async () => {
    const url = window.location.origin + window.location.pathname;

    if (navigator.share) {
      try {
        await navigator.share({ text: question, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError')
          return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="responsive" onClick={shuffle}>
          <IconArrowsShuffle size={19} aria-hidden="true" />
          {random}
        </Button>
        <Button
          size="responsive"
          tone="muted"
          onClick={shareQuestion}
          aria-label={share}
          title={share}
          className="aspect-square px-0 compact:px-0"
        >
          {status === 'copied' ? (
            <IconCheck size={19} aria-hidden="true" />
          ) : (
            <IconShare size={19} aria-hidden="true" />
          )}
        </Button>
        <span role="status" className="text-sm">
          {status === 'copied' && copied}
        </span>
      </div>
      {status === 'manual' && (
        <Input
          readOnly
          aria-label={copy}
          value={window.location.origin + window.location.pathname}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </>
  );
};

export default QuestionActions;
