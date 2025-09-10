import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';

const SoulSpace = () => {
  const { state } = useAppContext();
  return (
    <div className="p-6 ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('page.soulSpace.title', state.language)}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('page.soulSpace.subtitle', state.language)}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Meditation & Breathing Coach</CardTitle>
              <CardDescription>Guided exercises</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full">Start 3-min Breath</Button>
              <Button variant="outline" className="w-full">Start 5-min Calm</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Healing Music</CardTitle>
              <CardDescription>Calming sounds, playlists</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">Play white noise, rain, or piano ambience.</p>
              <Button variant="outline">Play Rain</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dream Log Analyzer</CardTitle>
              <CardDescription>Suggest rituals from patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">Log dreams and view suggested routines.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Creative Expression</CardTitle>
              <CardDescription>Drawing, playlists, journaling</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary">Open Canvas</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Letter to Future Me</CardTitle>
              <CardDescription>Schedule self-reflection</CardDescription>
            </CardHeader>
            <CardContent>
              <Button>Schedule Letter</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kindness Wall</CardTitle>
              <CardDescription>Post anonymous kind notes</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Add Note</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Safe Space</CardTitle>
              <CardDescription>Describe place → visualization</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Scene</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Roleplay Mode</CardTitle>
              <CardDescription>Talk to AI as friend/coach</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Start Practice</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SoulSpace;


