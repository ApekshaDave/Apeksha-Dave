import Image from 'next/image';
import { Mail, Github, Linkedin, Heart } from 'lucide-react';

export const metadata = {
  title: 'Contact — Apeksha Dave',
  description:
    'Connect with Apeksha Dave on Software Engineering, Backend Development, and AI/ML.',
};

export default function ContactPage() {
  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <div className="space-y-2.5">
          <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#7D58C9] dark:text-[#C4B5FD]">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Get in Touch</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Let&apos;s Connect <span className="text-[#9B7CE3] font-normal">♡</span>
          </h1>
          <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-xl">
            Always curious, always learning, always building in Software Engineering &amp; AI — feel free to reach out or follow my engineering journey on GitHub!
          </p>
        </div>

        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-[#3A2E54] shadow-md flex-shrink-0">
          <Image
            src="/images/profile-anya.jpg"
            alt="Apeksha profile picture"
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </div>

      {/* Main Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Email Card */}
        <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-4 shadow-sm">
          <div className="w-11 h-11 rounded-2xl bg-[#EFE8FC] dark:bg-[#2C2142] flex items-center justify-center text-[#5C3B88] dark:text-[#D8C7FC]">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#2E2042] dark:text-[#F5F0FF]">
              Direct Email
            </h2>
            <p className="text-xs text-[#695B82] dark:text-[#B6ABD0] mt-1">
              Say hi or reach out about Software Engineering &amp; AI projects.
            </p>
          </div>
          <a
            href="mailto:Apekshadave22@gmail.com"
            className="inline-block text-sm font-semibold text-[#7D58C9] dark:text-[#C4B5FD] hover:underline pt-1"
          >
            Apekshadave22@gmail.com
          </a>
        </div>

        {/* GitHub Journey Card */}
        <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-4 shadow-sm">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF0F6] dark:bg-[#352038] flex items-center justify-center text-[#9D3B72] dark:text-[#F5A8D0]">
            <Github className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#2E2042] dark:text-[#F5F0FF]">
              GitHub &amp; Journey Log
            </h2>
            <p className="text-xs text-[#695B82] dark:text-[#B6ABD0] mt-1">
              Follow my projects, experiments, practice code, and engineering journey log.
            </p>
          </div>
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-semibold text-[#7D58C9] dark:text-[#C4B5FD] hover:underline pt-1"
          >
            github.com/ApekshaDave
          </a>
        </div>
      </div>

      {/* Social Networks List */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
          Social Profiles &amp; Links
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="group p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#9B7CE3] transition-all flex items-center space-x-4 shadow-sm"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#F4EEFF] dark:bg-[#281F3D] flex items-center justify-center">
              <Github className="w-5 h-5 text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#7D58C9] transition-colors" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                GitHub
              </div>
              <div className="text-xs text-[#695B82] dark:text-[#B6ABD0]">github.com/ApekshaDave</div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240"
            target="_blank"
            rel="noreferrer"
            className="group p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#9B7CE3] transition-all flex items-center space-x-4 shadow-sm"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#F4EEFF] dark:bg-[#281F3D] flex items-center justify-center">
              <Linkedin className="w-5 h-5 text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#7D58C9] transition-colors" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                LinkedIn
              </div>
              <div className="text-xs text-[#695B82] dark:text-[#B6ABD0]">linkedin.com/in/apeksha-dave-39a339240</div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
