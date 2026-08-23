import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Text, 
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from './src/theme/colors';
import SplashScreen from './src/components/SplashScreen';
import { 
  recentlyPlayed, 
  madeForYou, 
  upNext, 
  allPlaylists, 
  aiModes, 
  currentSong 
} from './src/data/mockData';

const { width } = Dimensions.get('window');

type TabType = 'home' | 'search' | 'library' | 'airadio';
type LibraryTab = 'playlists' | 'albums' | 'artists' | 'songs';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showNowPlaying, setShowNowPlaying] = useState(false);
  const [showEQ, setShowEQ] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [libraryTab, setLibraryTab] = useState<LibraryTab>('playlists');
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set(['1']));
  const [shuffleOn, setShuffleOn] = useState(false);
  const [repeatOn, setRepeatOn] = useState(false);
  const [selectedEQPreset, setSelectedEQPreset] = useState('A.3.T.H.E.R');
  const [eqValues] = useState([6, 8, 5, 7, 6, 8, 7, 5, 6, 4]);
  const [bassBoost] = useState(60);
  const [virtualizer] = useState(40);
  const [loudness] = useState(70);
  const [npTab, setNpTab] = useState<'next' | 'lyrics' | 'related'>('next');

  const toggleLike = (songId: string) => {
    setLikedSongs(prev => {
      const next = new Set(prev);
      if (next.has(songId)) next.delete(songId);
      else next.add(songId);
      return next;
    });
  };

  // ============= MINI PLAYER (defined before use) =============
  const renderMiniPlayer = () => (
    <TouchableOpacity 
      style={styles.miniPlayer}
      onPress={() => setShowNowPlaying(true)}
    >
      <Image source={{ uri: currentSong.artwork }} style={styles.miniPlayerArt} />
      <View style={styles.miniPlayerInfo}>
        <Text style={styles.miniPlayerTitle} numberOfLines={1}>{currentSong.title}</Text>
        <Text style={styles.miniPlayerArtist} numberOfLines={1}>{currentSong.artist}</Text>
      </View>
      <TouchableOpacity onPress={() => setIsPlaying(!isPlaying)} style={styles.miniPlayerPlay}>
        <Ionicons 
          name={isPlaying ? 'pause' : 'play'} 
          size={24} 
          color={colors.text} 
        />
      </TouchableOpacity>
      <View style={styles.miniPlayerVisualizer}>
        {[8, 16, 12, 20, 10].map((h, i) => (
          <View key={i} style={[styles.vizBar, { height: h }]} />
        ))}
      </View>
    </TouchableOpacity>
  );

  // ============= BOTTOM TABS =============
  const renderBottomTabs = () => (
    <View style={styles.bottomTabs}>
      {([
        { key: 'home', icon: 'home' as const, label: 'Home' },
        { key: 'search', icon: 'search' as const, label: 'Search' },
        { key: 'library', icon: 'library' as const, label: 'Library' },
        { key: 'airadio', icon: 'radio' as const, label: 'AI Radio' },
      ] as const).map((tab) => (
        <TouchableOpacity 
          key={tab.key}
          style={styles.tabItem}
          onPress={() => setActiveTab(tab.key)}
        >
          <Ionicons 
            name={tab.icon} 
            size={24} 
            color={activeTab === tab.key ? colors.primary : colors.tabBarInactive} 
          />
          <Text style={[
            styles.tabLabel,
            activeTab === tab.key && styles.tabLabelActive
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  // ============= NOW PLAYING SCREEN =============
  if (showNowPlaying) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.nowPlayingContainer}>
          {/* Header */}
          <View style={styles.npHeader}>
            <TouchableOpacity onPress={() => setShowNowPlaying(false)}>
              <Ionicons name="chevron-down" size={28} color={colors.text} />
            </TouchableOpacity>
            <View style={styles.npHeaderCenter}>
              <Text style={styles.npHeaderLabel}>PLAYING FROM</Text>
              <Text style={styles.npHeaderTitle}>Chill Mix</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="ellipsis-vertical" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Album Art with glow */}
          <View style={styles.npArtworkContainer}>
            <View style={styles.npGlowOrb} />
            <View style={styles.npGlowOrb2} />
            <Image 
              source={{ uri: currentSong.artwork }} 
              style={styles.npArtwork}
            />
          </View>

          {/* Song Info */}
          <View style={styles.npSongInfo}>
            <View style={styles.npSongTitleRow}>
              <View style={styles.ultraHDBadge}>
                <Text style={styles.ultraHDBadgeText}>ULTRA HD</Text>
              </View>
            </View>
            <View style={styles.npTitleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.npTitle}>{currentSong.title}</Text>
                <Text style={styles.npArtist}>{currentSong.artist}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleLike(currentSong.id)}>
                <Ionicons 
                  name={likedSongs.has(currentSong.id) ? 'heart' : 'heart-outline'} 
                  size={28} 
                  color={likedSongs.has(currentSong.id) ? colors.accentPink : colors.text} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.npProgressContainer}>
            <View style={styles.npProgressBar}>
              <View style={[styles.npProgressFill, { width: '45%' }]} />
              <View style={[styles.npProgressThumb, { left: '45%' }]} />
            </View>
            <View style={styles.npTimeRow}>
              <Text style={styles.npTime}>1:34</Text>
              <Text style={styles.npTime}>3:28</Text>
            </View>
          </View>

          {/* Controls */}
          <View style={styles.npControls}>
            <TouchableOpacity onPress={() => setShuffleOn(!shuffleOn)}>
              <Ionicons 
                name="shuffle" 
                size={24} 
                color={shuffleOn ? colors.primary : colors.textSecondary} 
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="play-skip-back" size={32} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.npPlayButton}
              onPress={() => setIsPlaying(!isPlaying)}
            >
              <Ionicons 
                name={isPlaying ? 'pause' : 'play'} 
                size={36} 
                color={colors.text} 
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="play-skip-forward" size={32} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRepeatOn(!repeatOn)}>
              <Ionicons 
                name="repeat" 
                size={24} 
                color={repeatOn ? colors.primary : colors.textSecondary} 
              />
            </TouchableOpacity>
          </View>

          {/* Secondary Controls */}
          <View style={styles.npSecondaryControls}>
            <TouchableOpacity onPress={() => { setShowNowPlaying(false); setShowEQ(true); }}>
              <Ionicons name="options" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="document-text-outline" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="time-outline" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="share-outline" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View style={styles.npTabs}>
            {([
              { key: 'next' as const, label: 'UP NEXT' },
              { key: 'lyrics' as const, label: 'LYRICS' },
              { key: 'related' as const, label: 'RELATED' },
            ]).map(t => (
              <TouchableOpacity 
                key={t.key}
                style={[styles.npTab, npTab === t.key && styles.npTabActive]}
                onPress={() => setNpTab(t.key)}
              >
                <Text style={[styles.npTabText, npTab === t.key && styles.npTabTextActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Queue list */}
          {npTab === 'next' && (
            <FlatList
              data={upNext.slice(0, 4)}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.npQueueItem}>
                  <Image source={{ uri: item.artwork }} style={styles.npQueueArtwork} />
                  <View style={styles.npQueueInfo}>
                    <Text style={styles.npQueueTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.npQueueArtist} numberOfLines={1}>{item.artist}</Text>
                  </View>
                  <Text style={styles.npQueueDuration}>{item.duration}</Text>
                  <TouchableOpacity style={styles.npQueueReorder}>
                    <Ionicons name="reorder-two" size={20} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              )}
            />
          )}
          {npTab === 'lyrics' && (
            <ScrollView>
              <Text style={styles.lyricsText}>
                {'\n'}Looking at the stars tonight
                {'\n\n'}All the shining satellites
                {'\n\n'}Remind me of your eyes
                {'\n\n'}Like diamonds in the sky
                {'\n\n'}We were dancing in the moonlight
                {'\n\n'}Everything felt so right
                {'\n\n'}Now I'm lost without your light
                {'\n\n'}Searching through the night
              </Text>
            </ScrollView>
          )}
          {npTab === 'related' && (
            <FlatList
              data={recentlyPlayed.slice(0, 3)}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.npQueueItem}>
                  <Image source={{ uri: item.artwork }} style={styles.npQueueArtwork} />
                  <View style={styles.npQueueInfo}>
                    <Text style={styles.npQueueTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.npQueueArtist} numberOfLines={1}>{item.artist}</Text>
                  </View>
                  <Text style={styles.npQueueDuration}>{item.duration}</Text>
                </View>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    );
  }

  // ============= EQ SCREEN =============
  if (showEQ) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.eqContainer}>
          {/* Header */}
          <View style={styles.eqHeader}>
            <TouchableOpacity onPress={() => setShowEQ(false)}>
              <Ionicons name="chevron-back" size={28} color={colors.text} />
            </TouchableOpacity>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={styles.eqTitle}>A.3.T.H.E.R EQ</Text>
              <Text style={styles.eqSubtitle}>Advanced Equalizer</Text>
            </View>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Presets */}
            <View style={styles.eqPresetsContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {['Flat', 'A.3.T.H.E.R', 'Bass Boost', 'Vocal Boost', '+'].map((preset, i) => (
                  <TouchableOpacity 
                    key={i}
                    style={[
                      styles.eqPreset,
                      selectedEQPreset === preset && styles.eqPresetActive
                    ]}
                    onPress={() => preset !== '+' && setSelectedEQPreset(preset)}
                  >
                    <Text style={[
                      styles.eqPresetText,
                      selectedEQPreset === preset && styles.eqPresetTextActive
                    ]}>
                      {preset}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* EQ Sliders */}
            <View style={styles.eqSlidersContainer}>
              {([31, 62, 125, 250, 500, '1k', '2k', '4k', '8k', '16k'] as (number | string)[]).map((freq, i) => (
                <View key={i} style={styles.eqSliderColumn}>
                  <Text style={styles.eqFreqLabel}>{freq}</Text>
                  <View style={styles.eqSliderTrack}>
                    <View style={[styles.eqSliderFill, { 
                      height: `${(eqValues[i] / 12) * 100}%`,
                      bottom: 0 
                    }]} />
                    <View style={[styles.eqSliderThumb, {
                      bottom: `${(eqValues[i] / 12) * 100}%`
                    }]} />
                  </View>
                  <Text style={styles.eqValueLabel}>{eqValues[i] > 0 ? '+' : ''}{eqValues[i]}dB</Text>
                </View>
              ))}
            </View>

            {/* Effects */}
            <View style={styles.eqEffectsContainer}>
              {[
                { name: 'Bass Boost', value: bassBoost },
                { name: 'Virtualizer', value: virtualizer },
                { name: 'Loudness', value: loudness },
              ].map((effect, i) => (
                <View key={i} style={styles.eqEffectRow}>
                  <Text style={styles.eqEffectName}>{effect.name}</Text>
                  <View style={styles.eqEffectSlider}>
                    <View style={styles.eqEffectTrack}>
                      <View style={[styles.eqEffectFill, { width: `${effect.value}%` }]} />
                    </View>
                  </View>
                  <Text style={styles.eqEffectValue}>{effect.value}%</Text>
                </View>
              ))}
            </View>

            {/* Buttons */}
            <View style={styles.eqButtons}>
              <TouchableOpacity style={styles.eqResetBtn}>
                <Text style={styles.eqResetBtnText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.eqSaveBtn}>
                <Text style={styles.eqSaveBtnText}>Save Preset</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {renderMiniPlayer()}
        </View>
      </SafeAreaView>
    );
  }

  // ============= HOME SCREEN =============
  const renderHome = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greeting}>Good Evening,</Text>
          <Text style={styles.userName}>AL13N</Text>
          <Text style={styles.userTagline}>Adaptive • Intelligent • Immersive</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Focus Mode */}
      <TouchableOpacity style={styles.focusModeCard}>
        <View style={styles.focusModeGlow} />
        <View style={styles.focusModeContent}>
          <Text style={styles.focusModeLabel}>FOCUS MODE</Text>
          <Text style={styles.focusModeTitle}>Deep Focus</Text>
          <Text style={styles.focusModeDesc}>Lo-Fi beats • 120 BPM</Text>
        </View>
        <TouchableOpacity style={styles.focusModePlayBtn}>
          <Ionicons name="play" size={24} color={colors.text} />
        </TouchableOpacity>
      </TouchableOpacity>

      {/* Recently Played */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Played</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>
        <FlatList
          data={recentlyPlayed}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.songCard}>
              <Image source={{ uri: item.artwork }} style={styles.songCardArt} />
              <Text style={styles.songCardTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.songCardArtist} numberOfLines={1}>{item.artist}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Made For You */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Made For You</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>
        <FlatList
          data={madeForYou}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.playlistCard}>
              <Image source={{ uri: item.artwork }} style={styles.playlistCardArt} />
              <View style={styles.playlistCardInfo}>
                <Text style={styles.playlistCardTitle} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.playlistCardDesc} numberOfLines={1}>{item.description}</Text>
              </View>
              <TouchableOpacity style={styles.playlistPlayBtn}>
                <Ionicons name="play" size={18} color={colors.text} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );

  // ============= SEARCH SCREEN =============
  const renderSearch = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.screenTitle}>Search</Text>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <Text style={styles.searchPlaceholder}>What do you want to listen to?</Text>
      </View>
      <Text style={styles.sectionTitle}>Browse All</Text>
      <View style={styles.categoryGrid}>
        {['Pop', 'Hip-Hop', 'Rock', 'Electronic', 'R&B', 'Jazz', 'Classical', 'Lo-Fi', 'Ambient', 'Podcast'].map((cat, i) => (
          <TouchableOpacity key={i} style={[styles.categoryCard, { backgroundColor: getCategoryColor(i) }]}>
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 200 }} />
    </ScrollView>
  );

  // ============= LIBRARY SCREEN =============
  const renderLibrary = () => (
    <View style={styles.content}>
      <Text style={styles.screenTitle}>YOUR LIBRARY</Text>
      <View style={styles.libraryTabs}>
        {(['playlists', 'albums', 'artists', 'songs'] as LibraryTab[]).map((tab) => (
          <TouchableOpacity 
            key={tab}
            style={[styles.libraryTab, libraryTab === tab && styles.libraryTabActive]}
            onPress={() => setLibraryTab(tab)}
          >
            <Text style={[styles.libraryTabText, libraryTab === tab && styles.libraryTabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.newPlaylistBtn}>
        <Ionicons name="add" size={20} color={colors.primary} />
        <Text style={styles.newPlaylistText}>New Playlist</Text>
      </TouchableOpacity>
      <FlatList
        data={allPlaylists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.libraryItem}>
            {typeof item.artwork === 'string' && item.artwork.startsWith('http') ? (
              <Image source={{ uri: item.artwork }} style={styles.libraryItemArt} />
            ) : (
              <View style={[styles.libraryItemArt, styles.libraryItemArtHeart]}>
                <Text style={styles.heartEmoji}>{item.artwork}</Text>
              </View>
            )}
            <View style={styles.libraryItemInfo}>
              <Text style={styles.libraryItemTitle} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.libraryItemSubtitle}>Playlist • {item.songCount} songs</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="ellipsis-horizontal" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
      <View style={{ height: 200 }} />
    </View>
  );

  // ============= AI RADIO SCREEN =============
  const renderAIRadio = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.aiHeader}>
        <TouchableOpacity>
          <Ionicons name="chevron-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.aiTitle}>A.3.T.H.E.R AI</Text>
          <Text style={styles.aiSubtitle}>Adaptive Music Engine</Text>
        </View>
        <View style={{ width: 28 }} />
      </View>

      {/* AI Orb */}
      <View style={styles.aiOrbContainer}>
        <View style={styles.aiOrbGlow} />
        <View style={styles.aiOrb}>
          <Text style={styles.aiOrbLetter}>A</Text>
        </View>
        <View style={styles.aiOrbRing} />
      </View>

      <Text style={styles.modesSectionTitle}>Choose Your Mode</Text>
      {aiModes.map((mode) => (
        <TouchableOpacity key={mode.id} style={styles.modeCard}>
          <View style={styles.modeIconContainer}>
            <Ionicons name={mode.icon as any} size={24} color={colors.primary} />
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeName}>{mode.name}</Text>
            <Text style={styles.modeDesc}>{mode.description}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      ))}
      <View style={{ height: 100 }} />
    </ScrollView>
  );

  // ============= SPLASH SCREEN =============
  if (!splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  // ============= MAIN RENDER =============
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {activeTab === 'home' && renderHome()}
      {activeTab === 'search' && renderSearch()}
      {activeTab === 'library' && renderLibrary()}
      {activeTab === 'airadio' && renderAIRadio()}
      {renderMiniPlayer()}
      {renderBottomTabs()}
    </SafeAreaView>
  );
}

// ============= HELPERS =============
const getCategoryColor = (index: number): string => {
  const palette = [
    '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e',
    '#f97316', '#eab308', '#22c55e', '#14b8a6',
    '#06b6d4', '#3b82f6'
  ];
  return palette[index % palette.length];
};

// ============= STYLES =============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },

  // Bottom Tabs
  bottomTabs: {
    flexDirection: 'row',
    backgroundColor: colors.tabBar,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingBottom: 20,
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    color: colors.tabBarInactive,
    marginTop: 4,
  },
  tabLabelActive: {
    color: colors.primary,
  },

  // Mini Player
  miniPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    marginHorizontal: 12,
    borderRadius: 12,
    padding: 10,
    position: 'absolute',
    bottom: 85,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  miniPlayerArt: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  miniPlayerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  miniPlayerTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  miniPlayerArtist: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  miniPlayerPlay: {
    padding: 8,
  },
  miniPlayerVisualizer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginLeft: 12,
    height: 24,
  },
  vizBar: {
    width: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginHorizontal: 1,
  },

  // Home Header
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 16,
    marginBottom: 20,
  },
  greeting: {
    color: colors.text,
    fontSize: 16,
  },
  userName: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: 'bold',
  },
  userTagline: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    padding: 8,
    marginLeft: 8,
  },

  // Focus Mode
  focusModeCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  focusModeGlow: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.glowPurple,
    opacity: 0.3,
  },
  focusModeContent: {
    zIndex: 1,
  },
  focusModeLabel: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  focusModeTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  focusModeDesc: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  focusModePlayBtn: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewAll: {
    color: colors.primary,
    fontSize: 14,
  },

  // Song Cards
  songCard: {
    width: 140,
    marginRight: 12,
  },
  songCardArt: {
    width: 140,
    height: 140,
    borderRadius: 8,
  },
  songCardTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '500',
    marginTop: 8,
  },
  songCardArtist: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },

  // Playlist Cards
  playlistCard: {
    width: 160,
    marginRight: 12,
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    overflow: 'hidden',
  },
  playlistCardArt: {
    width: 160,
    height: 100,
  },
  playlistCardInfo: {
    padding: 10,
  },
  playlistCardTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  playlistCardDesc: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  playlistPlayBtn: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Search
  screenTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
  },
  searchPlaceholder: {
    color: colors.textMuted,
    fontSize: 16,
    marginLeft: 10,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    height: 100,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  categoryText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Library
  libraryTabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  libraryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: colors.backgroundCard,
  },
  libraryTabActive: {
    backgroundColor: colors.primary,
  },
  libraryTabText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  libraryTabTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  newPlaylistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  newPlaylistText: {
    color: colors.primary,
    fontSize: 14,
    marginLeft: 8,
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  libraryItemArt: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  libraryItemArtHeart: {
    backgroundColor: '#4c1d95',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartEmoji: {
    fontSize: 24,
  },
  libraryItemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  libraryItemTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  libraryItemSubtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },

  // AI Radio
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  aiTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  aiSubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  aiOrbContainer: {
    alignItems: 'center',
    marginBottom: 32,
    height: 180,
    justifyContent: 'center',
  },
  aiOrbGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.glowPurple,
    opacity: 0.2,
  },
  aiOrb: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.backgroundCard,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  aiOrbLetter: {
    color: colors.primary,
    fontSize: 40,
    fontWeight: 'bold',
  },
  aiOrbRing: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    opacity: 0.3,
  },
  modesSectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  modeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeInfo: {
    flex: 1,
    marginLeft: 12,
  },
  modeName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  modeDesc: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },

  // Now Playing
  nowPlayingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  npHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  npHeaderCenter: {
    alignItems: 'center',
  },
  npHeaderLabel: {
    color: colors.textMuted,
    fontSize: 10,
    letterSpacing: 1,
  },
  npHeaderTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  npArtworkContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 280,
    marginBottom: 24,
    position: 'relative',
  },
  npGlowOrb: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: colors.glowPurple,
    opacity: 0.3,
  },
  npGlowOrb2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    borderColor: colors.primaryLight,
    opacity: 0.4,
  },
  npArtwork: {
    width: 220,
    height: 220,
    borderRadius: 20,
    zIndex: 1,
  },
  npSongInfo: {
    marginBottom: 20,
  },
  npSongTitleRow: {
    marginBottom: 8,
  },
  ultraHDBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.3)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  ultraHDBadgeText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  npTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  npTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  npArtist: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: 4,
  },
  npProgressContainer: {
    marginBottom: 20,
  },
  npProgressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    position: 'relative',
  },
  npProgressFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  npProgressThumb: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.text,
    top: -4,
  },
  npTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  npTime: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  npControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  npPlayButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  npSecondaryControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  npTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    marginBottom: 16,
  },
  npTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  npTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  npTabText: {
    color: colors.textMuted,
    fontSize: 12,
    letterSpacing: 1,
  },
  npTabTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  npQueueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  npQueueArtwork: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  npQueueInfo: {
    flex: 1,
    marginLeft: 12,
  },
  npQueueTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  npQueueArtist: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  npQueueDuration: {
    color: colors.textMuted,
    fontSize: 12,
    marginRight: 8,
  },
  npQueueReorder: {
    padding: 4,
  },
  lyricsText: {
    color: colors.textSecondary,
    fontSize: 18,
    lineHeight: 36,
    textAlign: 'center',
    fontWeight: '500',
  },

  // EQ Screen
  eqContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  eqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  eqTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  eqSubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  eqPresetsContainer: {
    marginBottom: 24,
  },
  eqPreset: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundCard,
    marginRight: 8,
  },
  eqPresetActive: {
    backgroundColor: colors.primary,
  },
  eqPresetText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  eqPresetTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  eqSlidersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 200,
    marginBottom: 24,
  },
  eqSliderColumn: {
    alignItems: 'center',
    flex: 1,
  },
  eqFreqLabel: {
    color: colors.textSecondary,
    fontSize: 10,
    marginBottom: 8,
  },
  eqSliderTrack: {
    width: 4,
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    position: 'relative',
  },
  eqSliderFill: {
    position: 'absolute',
    width: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  eqSliderThumb: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    left: -5,
  },
  eqValueLabel: {
    color: colors.textMuted,
    fontSize: 9,
    marginTop: 8,
  },
  eqEffectsContainer: {
    marginBottom: 24,
  },
  eqEffectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  eqEffectName: {
    color: colors.text,
    fontSize: 14,
    width: 100,
  },
  eqEffectSlider: {
    flex: 1,
    marginHorizontal: 12,
  },
  eqEffectTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  eqEffectFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  eqEffectValue: {
    color: colors.textSecondary,
    fontSize: 13,
    width: 40,
    textAlign: 'right',
  },
  eqButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  eqResetBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    marginRight: 8,
    alignItems: 'center',
  },
  eqResetBtnText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  eqSaveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.primary,
    marginLeft: 8,
    alignItems: 'center',
  },
  eqSaveBtnText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
