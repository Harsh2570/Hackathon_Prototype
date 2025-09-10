import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';

const StudentSpace = () => {
  const [pomodoroMinutes, setPomodoroMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecondsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    setSecondsLeft(pomodoroMinutes * 60);
  }, [pomodoroMinutes]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const { state } = useAppContext();
  return (
    <div className="p-6 ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('page.studentSpace.title', state.language)}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('page.studentSpace.subtitle', state.language)}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Study Buddy</CardTitle>
              <CardDescription>Pomodoro timer + hydration reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Input type="number" min={5} max={60} value={pomodoroMinutes} onChange={(e)=>setPomodoroMinutes(parseInt(e.target.value||'25'))} className="w-24" />
                <span className="text-sm text-gray-600 dark:text-gray-400">minutes</span>
              </div>
              <div className="text-4xl font-mono text-center">{mm}:{ss}</div>
              <div className="flex gap-2">
                <Button onClick={()=>setRunning(true)} disabled={running || secondsLeft===0}>Start</Button>
                <Button variant="outline" onClick={()=>setRunning(false)}>Pause</Button>
                <Button variant="secondary" onClick={()=>setSecondsLeft(pomodoroMinutes*60)}>Reset</Button>
              </div>
              <p className="text-xs text-gray-500">Hydration tip: sip water every 25 minutes.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>College Scripts</CardTitle>
              <CardDescription>Polite replies for teachers/exam stress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-700 dark:text-gray-300">Examples:</p>
              <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>“I appreciate the feedback. Could I get guidance on improving X?”</li>
                <li>“I’m feeling anxious about the exam. Are there practice sets I can try?”</li>
              </ul>
              <Button variant="outline" className="w-full">Generate More</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Peer Support</CardTitle>
              <CardDescription>Anonymous Q&A among students</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">Post questions in Community with “Anonymous” toggle.</p>
              <Badge variant="outline">Community</Badge>
            </CardContent>
          </Card>

          

          <Card>
            <CardHeader>
              <CardTitle>Habit Builder</CardTitle>
              <CardDescription>Daily small goals</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>Drink water</li>
                <li>Read 5 mins</li>
                <li>Stretch</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resource Library</CardTitle>
              <CardDescription>Study hacks, stress relief content</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">Browse Knowledge Hub for curated tips and guides.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Forums</CardTitle>
              <CardDescription>Topic-specific student spaces</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">Join threads on exams, productivity, and wellbeing.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentSpace;


