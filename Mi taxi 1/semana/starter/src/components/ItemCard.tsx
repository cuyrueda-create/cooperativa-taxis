// ============================================================
// COMPONENT: ItemCard - Cooperativa de Taxis
// ============================================================
// Tarjeta reutilizable para mostrar un elemento del dominio.
// Este componente se renderiza por cada item en HomeScreen.
// ============================================================

import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Driver, Vehicle, Trip, Earning } from '../types';

type Item = Driver | Vehicle | Trip | Earning;

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  
  // Función para obtener el subtítulo según el tipo de item
  const getSubtitle = () => {
    if ('phone' in item && 'license' in item) {
      // Es un Driver (conductor)
      return `📞 ${item.phone} | 🪪 ${item.license} | ⭐ ${item.rating}`;
    }
    if ('plate' in item && 'model' in item) {
      // Es un Vehicle (vehículo)
      return `🚗 ${item.plate} | ${item.model} | ${item.year}`;
    }
    if ('origin' in item && 'destination' in item) {
      // Es un Trip (viaje)
      return `📍 ${item.origin} → ${item.destination} | 💰 $${item.fare} | ${item.status}`;
    }
    if ('amount' in item) {
      // Es un Earning (ganancia)
      return `💰 $${item.amount} | 📅 ${item.date}`;
    }
    return '';
  };

  // Texto del botón según el tipo
  const getButtonText = () => {
    if ('phone' in item) return 'Ver viajes';
    if ('plate' in item) return 'Ver conductor';
    if ('origin' in item) return 'Ver detalle';
    if ('amount' in item) return 'Ver comprobante';
    return 'Ver detalles';
  };

  // Imagen por defecto
  const getDefaultImage = () => {
    if ('phone' in item) return 'https://placehold.co/600x400/1a2634/ffffff?text=Conductor';
    if ('plate' in item) return 'https://placehold.co/600x400/1a2634/ffffff?text=Vehículo';
    if ('origin' in item) return 'https://placehold.co/600x400/1a2634/ffffff?text=Viaje';
    return 'https://placehold.co/600x400/1a2634/ffffff?text=Taxi';
  };

  const imageUrl = ('imageUri' in item && item.imageUri) ? item.imageUri : getDefaultImage();
  const displayName = item.name || (('model' in item) ? item.model : 'Elemento');

  return (
    <Pressable 
      style={styles.card} 
      onPress={() => onPress(item)}
      android_ripple={{ color: '#1f2a3a' }}
    >
      <Image 
        source={{ uri: imageUrl }} 
        style={styles.cardImage} 
        resizeMode="cover"
      />
      
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{displayName}</Text>
        <Text style={styles.cardSubtitle}>{getSubtitle()}</Text>
        
        <View style={styles.actionButton}>
          <Text style={styles.actionText}>{getButtonText()}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#0d1117',
  },
  cardBody: {
    padding: 16,
    gap: 8,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    lineHeight: 20,
  },
  actionButton: {
    marginTop: 8,
    backgroundColor: '#2ea043',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
});