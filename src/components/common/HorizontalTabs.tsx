import {ScrollView, View, Pressable} from 'react-native';
import CustomText from './CustomText';
import LinearGradient from 'react-native-linear-gradient';
import {useState, useRef} from 'react';

type TabTextSelector<T> = keyof T;

interface TabsProps<T> {
  tabs: T[];
  activeTab: T;
  onTabPress: (tab: T) => void;
  tabText?: TabTextSelector<T>;
  wrapperClassName?: string;
}

const Tabs = <T,>({
  tabs,
  activeTab,
  onTabPress,
  tabText,
  wrapperClassName = '',
}: TabsProps<T>) => {
  const [showLeftShadow, setShowLeftShadow] = useState(false);
  const [showRightShadow, setShowRightShadow] = useState(false);

  const scrollViewWidthRef = useRef(0);

  const handleScroll = (event: any) => {
    const {contentOffset, contentSize, layoutMeasurement} = event.nativeEvent;

    const contentWidth = contentSize.width;
    const scrollViewWidth = layoutMeasurement.width;
    const scrollPosition = contentOffset.x;

    const threshold = 10;
    const isAtStart = scrollPosition <= threshold;
    const isAtEnd =
      scrollPosition >= contentWidth - scrollViewWidth - threshold;

    setShowLeftShadow(!isAtStart);
    setShowRightShadow(!isAtEnd && contentWidth > scrollViewWidth);
  };

  const handleContentSizeChange = (contentWidth: number) => {
    if (contentWidth > scrollViewWidthRef.current) {
      setShowRightShadow(true);
    } else {
      setShowRightShadow(false);
    }
  };

  const handleLayout = (event: any) => {
    scrollViewWidthRef.current = event.nativeEvent.layout.width;
  };

  return (
    <View className={`relative ${wrapperClassName}`}>
      {showLeftShadow && (
        <View className="absolute left-0 top-0 bottom-0 z-10 w-4">
          <LinearGradient
            colors={['#E9F5E6', 'rgba(7, 44, 44, 0)']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            className="flex-1"
          />
        </View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        onContentSizeChange={handleContentSizeChange}
        onLayout={handleLayout}
        scrollEventThrottle={16}>
        <View className="flex-row items-center bg-suplementary-100 border-b border-b-suplementary-500/20  min-w-full">
          {tabs.map((tab, index) => {
            const isActive = tabText
              ? tab[tabText] === activeTab[tabText]
              : tab === activeTab;
            const tabTitle = tabText
              ? (tab[tabText] as string)
              : (tab as string);

            return (
              <Pressable
                key={tabText ? `${tab[tabText]}-${index}` : `${tab}-${index}`}
                onPress={() => onTabPress(tab)}
                className="px-4 min-h-12 min-w-16 items-center justify-center relative">
                <CustomText
                  className={`font-medium ${
                    isActive ? 'text-suplementary-700' : 'text-suplementary-500'
                  }`}>
                  {tabTitle}
                </CustomText>
                {isActive && (
                  <View className="w-12 bg-suplementary-700 h-1 rounded-full absolute bottom-0" />
                )}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {showRightShadow && (
        <View className="absolute right-0 top-0 bottom-0 z-10 w-4">
          <LinearGradient
            colors={['rgba(7, 44, 44, 0)', '#E9F5E6']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            className="flex-1"
          />
        </View>
      )}
    </View>
  );
};

export default Tabs;
