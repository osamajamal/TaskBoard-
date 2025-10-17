import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TaskFilter } from '../../models/Task';
import { ThemeColors } from '../../theme/colors';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

interface FilterBarProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  colors: ThemeColors;
}

const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  onFilterChange,
  colors,
}) => {
  const filters: TaskFilter[] = ['all', 'pending', 'completed'];

  return (
    <View style={styles.container}>
      {filters.map(filter => (
        <TouchableOpacity
          key={filter}
          style={[
            styles.filterButton,
            {
              backgroundColor:
                activeFilter === filter ? colors.primary : colors.surface,
            },
          ]}
          onPress={() => onFilterChange(filter)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.filterText,
              {
                color: activeFilter === filter ? '#FFFFFF' : colors.text,
              },
            ]}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: scale(16),
    gap: scale(8),
    marginBottom: verticalScale(8),
  },
  filterButton: {
    flex: 1,
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(8),
    alignItems: 'center',
  },
  filterText: {
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
});

export default FilterBar;
