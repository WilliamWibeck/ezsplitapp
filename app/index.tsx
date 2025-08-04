import * as React from 'react';
import { View, } from 'react-native';
import Animated, { FadeInUp, FadeOutDown, LayoutAnimationConfig, } from 'react-native-reanimated';
import { Info } from '~/lib/icons/Info';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Button } from '~/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';
import { Progress } from '~/components/ui/progress';
import { Text } from '~/components/ui/text';
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/ui/tooltip';
import { Stack } from 'expo-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '~/components/ui/accordion';
import { useState } from 'react';


type Person = {
  personId: string;
  name: string;
  owedAmount: number;
  owesAmount: number;
};

type Group = {
  id: string;
  name: string;
  persons: Person[]; // Array of Person objects
  total: number;
};

export default function Screen() {
  const [groups, setGroups] = useState<Group[]>([
    {
      id: 'group-1',
      name: 'Family Vacation',
      persons: [
        { personId: 'p1', name: 'Alice', owedAmount: 50, owesAmount: 0 },
        { personId: 'p2', name: 'Bob', owedAmount: 0, owesAmount: 30 },
        { personId: 'p3', name: 'Charlie', owedAmount: 20, owesAmount: 0 },
      ],
      total: 70,
    },
    {
      id: 'group-2',
      name: 'Weekend Getaway',
      persons: [
        { personId: 'p4', name: 'David', owedAmount: 0, owesAmount: 75 },
        { personId: 'p5', name: 'Eve', owedAmount: 100, owesAmount: 0 },
      ],
      total: 25,
    },
    {
      id: 'group-3',
      name: 'Project Team Lunch',
      persons: [
        { personId: 'p6', name: 'Frank', owedAmount: 15, owesAmount: 0 },
        { personId: 'p7', name: 'Grace', owedAmount: 0, owesAmount: 15 },
      ],
      total: 0, // Balanced group
    },
  ]);

  const handleRemoveGroup = (groupIdToRemove: string) => {
    // Filter out the group with the matching ID to create a new array
    const updatedGroups = groups.filter(group => group.id !== groupIdToRemove);
    // Update the state with the new array
    setGroups(updatedGroups);
  };

  return (
    <View className='flex-1 justify-center items-center gap-5 p-6 bg-secondary/30'>
      {groups.length > 0 ? (
        <Accordion
          type='multiple'
          collapsible
          // You can set default values if you want some accordions open initially
          // defaultValue={groups.map(group => group.id)} // Example: open all by default
          className='w-full max-w-sm native:max-w-md'
        >
          {groups.map((group) => (
            <AccordionItem key={group.id} value={group.id} className="mb-2 rounded-lg overflow-hidden bg-white shadow-md">
              <AccordionTrigger className="p-4 flex-row justify-between items-center bg-gray-100 rounded-t-lg">
                <Text className="text-lg font-semibold text-gray-800">{group.name}</Text>
                <Text className={`text-base font-bold ${group.total > 0 ? 'text-green-600' : group.total < 0 ? 'text-red-600' : 'text-gray-500'}`}>
                  Total: ${group.total.toFixed(2)}
                </Text>
                <Button
                    variant="destructive" // Assuming your Button component has a 'destructive' variant for styling
                    size="sm" // Assuming your Button component has a 'sm' size
                    onPress={() => handleRemoveGroup(group.id)} // Use onPress for React Native buttons
                    className="ml-2 px-3 py-1 rounded-md" // Tailwind classes for button styling
                  >
                    <Text className="text-white text-sm">Remove</Text>
                  </Button>
              </AccordionTrigger>
              <AccordionContent className="p-4 border-t border-gray-200">
                {group.persons.length > 0 ? (
                  group.persons.map((person) => (
                    <View key={person.personId} className="flex-row justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <Text className="text-base text-gray-700">{person.name}</Text>
                      <View className="flex-row gap-2">
                        {person.owedAmount > 0 && (
                          <Text className="text-green-600 font-medium">Owed: ${person.owedAmount.toFixed(2)}</Text>
                        )}
                        {person.owesAmount > 0 && (
                          <Text className="text-red-600 font-medium">Owes: ${person.owesAmount.toFixed(2)}</Text>
                        )}
                        {person.owedAmount === 0 && person.owesAmount === 0 && (
                          <Text className="text-gray-500">Balanced</Text>
                        )}
                      </View>
                    </View>
                  ))
                ) : (
                  <Text className="text-gray-500 italic">No persons in this group.</Text>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <Text className="text-gray-600 text-lg">No groups to display. Add some data!</Text>
      )}
    </View>
  );
}