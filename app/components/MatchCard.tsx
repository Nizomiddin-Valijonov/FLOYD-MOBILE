import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Image, Text, TouchableOpacity, View, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';
import commandIcon from '~/icons/command-icon.png';
import avatar from '~/icons/avatar_global.png';
import { MatchInterface } from '~/types/match-interface';

interface CardProps {
  match: MatchInterface;
}

const MatchCard: React.FC<CardProps> = ({ match }) => {
  const [isOpen, setIsOpen] = useState(false);
  const heightAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(heightAnim, {
      toValue: isOpen ? 200 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isOpen]);

  const statusBgColor = useMemo(() => {
    const status = match.status.toLocaleLowerCase();
    return status === 'ongoing'
      ? 'bg-[#43AD28] px-5'
      : status === 'finished'
        ? 'bg-[#EB0237] px-5'
        : 'bg-gray-500 px-3';
  }, [match.status]);

  const renderPlayers = (players: { username: string; kills: number }[]) =>
    players?.map((player, index) => (
      <View key={index} className="w-[32%] items-center rounded-md bg-[#101318] p-2">
        <View className="flex-row items-center gap-1">
          <Image source={avatar} />
          <Text className="text-center text-sm font-bold text-white">{player.username}</Text>
        </View>
        <Text className="text-center text-[12px] text-white">Убийств:: {player.kills}</Text>
      </View>
    ));

  return (
    <View className="mt-5 rounded-lg bg-[#0B0E12] px-1 py-2">
      <View className="flex flex-row items-center justify-between">
        {/* Away Team */}
        <View className="flex w-[30%] flex-row items-center gap-2">
          <Image source={commandIcon} className="w-[25%]" />
          <Text className="text-sm text-white">{match.awayTeam.name}</Text>
        </View>

        {/* Score + Status */}
        <View className="flex flex-col items-center justify-center gap-1">
          <Text className="text-white">
            {match.awayScore} : {match.homeScore}
          </Text>
          <Text className={`rounded-lg py-1 text-sm text-white ${statusBgColor}`}>
            {match.status}
          </Text>
          <TouchableOpacity onPress={() => setIsOpen((prev) => !prev)}>
            <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} color="white" size={20} />
          </TouchableOpacity>
        </View>

        {/* Home Team */}
        <View className="flex w-[35%] flex-row items-center gap-2">
          <Text className="text-sm text-white">{match.homeTeam.name}</Text>
          <Image source={commandIcon} className="w-[25%]" />
        </View>
      </View>

      {/* Expanded Players Info */}
      <Animated.View style={{ height: heightAnim, overflow: 'hidden' }}>
        {isOpen && (
          <View>
            <View className="mt-3 flex-row flex-wrap justify-between rounded-lg p-1">
              {renderPlayers(match.awayTeam.players)}
            </View>

            <View className="my-3 flex-row items-center gap-2">
              <View className="h-[2px] flex-grow bg-[#313A47]" />
              <Text className="text-[#313A47]">VS</Text>
              <View className="h-[2px] flex-grow bg-[#313A47]" />
            </View>

            <View className="mt-3 flex-row flex-wrap justify-between rounded-lg p-1">
              {renderPlayers(match.homeTeam.players)}
            </View>
          </View>
        )}
      </Animated.View>
    </View>
  );
};

export default MatchCard;
