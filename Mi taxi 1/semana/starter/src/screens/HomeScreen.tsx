// ============================================================
// SCREEN: HomeScreen - Cooperativa de Taxis CON FILTROS
// ============================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Item } from '../types';
import { ItemCard } from '../components/ItemCard';
import { mockDrivers, mockVehicles, mockTrips, mockEarnings } from '../data/mockData';

type FilterType = 'all' | 'driver' | 'vehicle' | 'trip' | 'earning';

export function HomeScreen(): React.JSX.Element {
  const [filter, setFilter] = useState<FilterType>('all');

  // Obtener items filtrados
  const getFilteredItems = (): Item[] => {
    switch (filter) {
      case 'driver':
        return mockDrivers;
      case 'vehicle':
        return mockVehicles;
      case 'trip':
        return mockTrips;
      case 'earning':
        return mockEarnings;
      default:
        return [...mockDrivers, ...mockVehicles, ...mockTrips, ...mockEarnings];
    }
  };

  // Contar elementos por categoría
  const getCount = (type: FilterType) => {
    switch (type) {
      case 'driver': return mockDrivers.length;
      case 'vehicle': return mockVehicles.length;
      case 'trip': return mockTrips.length;
      case 'earning': return mockEarnings.length;
      default: return mockDrivers.length + mockVehicles.length + mockTrips.length + mockEarnings.length;
    }
  };

  const filteredItems = getFilteredItems();
  const DOMAIN_TITLE = '🚖 Cooperativa de Taxis';
  const DOMAIN_SUBTITLE = `${getCount('all')} elementos | Conductores • Vehículos • Viajes • Ganancias`;

  function handleItemPress(item: Item): void {
    let tipo = '';
    if ('phone' in item && 'license' in item) tipo = 'Conductor';
    else if ('plate' in item && 'model' in item) tipo = 'Vehículo';
    else if ('origin' in item && 'destination' in item) tipo = 'Viaje';
    else if ('amount' in item) tipo = 'Ganancia';
    console.log(`[${tipo}] Seleccionado:`, item.name);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1117" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{DOMAIN_TITLE}</Text>
        <Text style={styles.headerSubtitle}>{DOMAIN_SUBTITLE}</Text>
      </View>

      {/* Filtros - Versión mejorada */}
      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScrollContent}>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'all' && styles.filterActive]} 
            onPress={() => setFilter('all')}>
            <Text style={styles.filterText}>📋 Todos ({getCount('all')})</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'driver' && styles.filterActive]} 
            onPress={() => setFilter('driver')}>
            <Text style={styles.filterText}>👤 Conductores ({getCount('driver')})</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'vehicle' && styles.filterActive]} 
            onPress={() => setFilter('vehicle')}>
            <Text style={styles.filterText}>🚗 Vehículos ({getCount('vehicle')})</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'trip' && styles.filterActive]} 
            onPress={() => setFilter('trip')}>
            <Text style={styles.filterText}>📍 Viajes ({getCount('trip')})</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'earning' && styles.filterActive]} 
            onPress={() => setFilter('earning')}>
            <Text style={styles.filterText}>💰 Ganancias ({getCount('earning')})</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Lista de tarjetas */}
      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} onPress={handleItemPress} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    backgroundColor: '#0d1117',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 4,
  },
  filterWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    paddingVertical: 8,
  },
  filterScrollContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#21262d',
  },
  filterActive: {
    backgroundColor: '#2ea043',
  },
  filterText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
});