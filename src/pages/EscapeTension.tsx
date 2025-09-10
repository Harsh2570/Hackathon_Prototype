import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../contexts/AppContext';
import { t } from '../lib/utils';

const EscapeTension = () => {
  const { state } = useAppContext();
  return (
    <div className="p-6 ml-64">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('page.escapeTension.title', state.language)}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('page.escapeTension.subtitle', state.language)}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Journaling Dump</CardTitle>
              <CardDescription>Write & lock away thoughts</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Open Journal</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Intrusive Thought Buster</CardTitle>
              <CardDescription>Reframe obsessive loops</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Get Reframe</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Grounding Tools</CardTitle>
              <CardDescription>5-4-3-2-1 senses</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Start Grounding</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sleep Companion</CardTitle>
              <CardDescription>Night journaling + audios</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Open Sleep Tools</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loop Breaker Button</CardTitle>
              <CardDescription>Random distraction</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Surprise Me</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Body Reassurance</CardTitle>
              <CardDescription>Explain harmless symptoms</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full">Learn More</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distraction Vault</CardTitle>
              <CardDescription>Mini-games, art, fun tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Open Vault</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EscapeTension;


