import React, { useEffect, useRef, useMemo } from 'react';
import { Text, View, TouchableOpacity, FlatList, Animated, Easing, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import Select from '~/components/Select';
import MatchCard from '~/components/MatchCard';
import { useFetch } from '~/helpers/Swr';
import { MatchRes } from '~/types/match-interface';
import logo from '~/assets/Match Tracker.png';
import refreshIcon from '~/icons/Refresh.png';

export default function Home() {
  const { data, error, isLoading, mutate } = useFetch<MatchRes>('/fronttemp');
  const arrayData = data?.data.matches ?? [];

  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isLoading) {
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      rotateAnim.setValue(0);
    }
  }, [isLoading]);

  const spin = useMemo(
    () =>
      rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }),
    [rotateAnim]
  );

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} contentFit="contain" />

      <Select />

      <TouchableOpacity style={styles.refreshButton} onPress={() => mutate()}>
        <Text style={styles.refreshText}>Обновить</Text>
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Image source={refreshIcon} style={styles.refreshIcon} />
        </Animated.View>
      </TouchableOpacity>

      {isLoading ? (
        <Text style={styles.loadingText}>Loading...</Text>
      ) : (
        <FlatList
          data={arrayData}
          keyExtractor={(item) => item.title}
          renderItem={({ item }) => <MatchCard match={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06080C',
    paddingHorizontal: '3%',
  },
  logo: {
    width: '50%',
    height: 20,
    alignSelf: 'center',
    marginTop: 20,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EB0237',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  refreshText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
  refreshIcon: {
    width: 24,
    height: 24,
    tintColor: 'white',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 20,
    color: 'white',
    marginTop: 20,
  },
});
