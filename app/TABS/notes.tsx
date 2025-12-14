import React, { useState, useMemo, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, X, Save, Trash2, Tag, BookOpen, GraduationCap } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../contexts/ThemeContext';
import { useNotes, Note } from '../../contexts/NotesContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';

export default function NotesScreen() {
  const { theme, isDark } = useTheme();
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const [selectedNotebook, setSelectedNotebook] = useState<'personal' | 'academic'>('personal');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const filteredNotes = useMemo(() => {
    return notes
      .filter(n => n.notebook === selectedNotebook)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [notes, selectedNotebook]);

  const handleAddPress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setEditingNote(null);
      setTitle('');
      setContent('');
      setTags('');
      setModalVisible(true);
    });
  };

  const handleSave = () => {
    if (title.trim()) {
      const tagsArray = tags
        .split(',')
        .map(t => t.trim())
        .filter(t => t);

      if (editingNote) {
        updateNote(editingNote.id, {
          title: title.trim(),
          content: content.trim(),
          tags: tagsArray,
        });
      } else {
        addNote({
          notebook: selectedNotebook,
          title: title.trim(),
          content: content.trim(),
          tags: tagsArray,
        });
      }

      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      setModalVisible(false);
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setTags(note.tags.join(', '));
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    deleteNote(id);
  };

  const handleNotebookChange = (notebook: 'personal' | 'academic') => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedNotebook(notebook);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={isDark
          ? ['#6366F1', '#0F172A']
          : ['#818CF8', '#C7D2FE', '#F8FAFC']
        }
        style={styles.gradient}
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText variant="heading">Notes</ThemedText>
        </View>

        <View style={styles.notebookSelector}>
          <GlassCard style={styles.notebookCard}>
            <View style={styles.notebookButtons}>
              <TouchableOpacity
                onPress={() => handleNotebookChange('personal')}
                style={[
                  styles.notebookButton,
                  selectedNotebook === 'personal' && {
                    backgroundColor: theme.primary,
                  },
                ]}
              >
                <BookOpen
                  size={18}
                  color={selectedNotebook === 'personal' ? '#FFF' : theme.text}
                />
                <ThemedText
                  variant="caption"
                  style={{
                    color: selectedNotebook === 'personal' ? '#FFF' : theme.text,
                    marginLeft: 8,
                  }}
                >
                  Personal
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleNotebookChange('academic')}
                style={[
                  styles.notebookButton,
                  selectedNotebook === 'academic' && {
                    backgroundColor: theme.primary,
                  },
                ]}
              >
                <GraduationCap
                  size={18}
                  color={selectedNotebook === 'academic' ? '#FFF' : theme.text}
                />
                <ThemedText
                  variant="caption"
                  style={{
                    color: selectedNotebook === 'academic' ? '#FFF' : theme.text,
                    marginLeft: 8,
                  }}
                >
                  Academic
                </ThemedText>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredNotes.length === 0 && (
            <GlassCard style={styles.emptyState}>
              <BookOpen size={48} color={theme.textTertiary} />
              <ThemedText variant="title" color="secondary" style={{ marginTop: 16 }}>
                No notes yet
              </ThemedText>
              <ThemedText variant="body" color="tertiary" style={{ marginTop: 8 }}>
                Tap + to create your first note
              </ThemedText>
            </GlassCard>
          )}

          <View style={styles.notesGrid}>
            {filteredNotes.map(note => (
              <TouchableOpacity
                key={note.id}
                onPress={() => handleEdit(note)}
                activeOpacity={0.8}
              >
                <GlassCard style={styles.noteCard}>
                  <ThemedText variant="title" numberOfLines={1}>
                    {note.title}
                  </ThemedText>
                  {note.content && (
                    <ThemedText
                      variant="body"
                      color="secondary"
                      style={styles.noteContent}
                      numberOfLines={3}
                    >
                      {note.content}
                    </ThemedText>
                  )}
                  {note.tags.length > 0 && (
                    <View style={styles.tagsContainer}>
                      {note.tags.slice(0, 3).map((tag, idx) => (
                        <View
                          key={idx}
                          style={[
                            styles.tag,
                            { backgroundColor: theme.primary + '20' },
                          ]}
                        >
                          <Tag size={10} color={theme.primary} />
                          <ThemedText
                            variant="small"
                            style={{ color: theme.primary, marginLeft: 4 }}
                          >
                            {tag}
                          </ThemedText>
                        </View>
                      ))}
                    </View>
                  )}
                  <ThemedText variant="small" color="tertiary" style={styles.noteDate}>
                    {new Date(note.updatedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </ThemedText>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <Animated.View
          style={[
            styles.fabContainer,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <TouchableOpacity
            onPress={handleAddPress}
            activeOpacity={0.8}
            style={[styles.fab, { backgroundColor: theme.primary }]}
          >
            <Plus size={32} color="#FFF" strokeWidth={3} />
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <LinearGradient
            colors={isDark
              ? ['#6366F1', '#0F172A']
              : ['#818CF8', '#C7D2FE', '#F8FAFC']
            }
            style={styles.gradient}
          />

          <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={28} color={theme.text} />
              </TouchableOpacity>
              <ThemedText variant="title">
                {editingNote ? 'Edit Note' : 'New Note'}
              </ThemedText>
              <View style={styles.modalActions}>
                {editingNote && (
                  <TouchableOpacity
                    onPress={() => {
                      handleDelete(editingNote.id);
                      setModalVisible(false);
                    }}
                    style={styles.deleteIcon}
                  >
                    <Trash2 size={22} color={theme.error} />
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  onPress={handleSave}
                  style={[styles.saveButton, { backgroundColor: theme.primary }]}
                >
                  <Save size={20} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalContent}
              keyboardShouldPersistTaps="handled"
            >
              <GlassCard>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Title"
                  placeholderTextColor={theme.textTertiary}
                  style={[styles.titleInput, { color: theme.text }]}
                />
              </GlassCard>

              <GlassCard style={styles.contentCard}>
                <TextInput
                  value={content}
                  onChangeText={setContent}
                  placeholder="Write your note here..."
                  placeholderTextColor={theme.textTertiary}
                  style={[styles.contentInput, { color: theme.text }]}
                  multiline
                  textAlignVertical="top"
                />
              </GlassCard>

              <GlassCard>
                <View style={styles.tagsInput}>
                  <Tag size={16} color={theme.textSecondary} />
                  <TextInput
                    value={tags}
                    onChangeText={setTags}
                    placeholder="Tags (comma separated)"
                    placeholderTextColor={theme.textTertiary}
                    style={[styles.tagsTextInput, { color: theme.text }]}
                  />
                </View>
              </GlassCard>
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '30%',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  notebookSelector: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  notebookCard: {
    padding: 4,
  },
  notebookButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  notebookButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  notesGrid: {
    gap: 12,
  },
  noteCard: {
    padding: 16,
  },
  noteContent: {
    marginTop: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  noteDate: {
    marginTop: 12,
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 80,
    right: 20,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deleteIcon: {
    padding: 4,
  },
  saveButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalScroll: {
    flex: 1,
  },
  modalContent: {
    padding: 20,
    gap: 16,
  },
  titleInput: {
    fontSize: 20,
    fontWeight: '600' as const,
    padding: 0,
  },
  contentCard: {
    minHeight: 300,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 24,
    padding: 0,
    minHeight: 280,
  },
  tagsInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tagsTextInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
});
