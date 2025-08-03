// Styles/DashboardAdminStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
container: {
    flex: 1,
    padding: 16,
    marginTop:45,
    backgroundColor: '#f5f5f5',
  },
  noParqueaderoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    marginBottom: 16,
        alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  titleName:{
    fontSize:20,
    color:"#00fc22ff",
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
  },
  addButton: {
    borderRadius: 8,
    marginBottom: 16,
  },
  addButtonContent: {
    height: 48,
  },
  listContent: {
    paddingBottom: 16,
  },
  surfaceCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  codigoText: {
    fontWeight: 'bold',
  },
  estadoChip: {
    borderRadius: 16,
    borderWidth: 1,
  },
  estadoDisponible: {
    backgroundColor: '#e8f5e9',
    borderColor: '#a5d6a7',
  },
  estadoOcupado: {
    backgroundColor: '#ffebee',
    borderColor: '#ef9a9a',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  emptyList: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    marginBottom: 16,
    color: '#666',
  },
});
