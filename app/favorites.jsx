import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
} from "react-native";

import { useRouter } from "expo-router";

import colors from "../constants/colors";
import RecipeCard from "../components/RecipeCard";

import {
    useFavorites,
} from "../context/FavoritesContext";

export default function FavoritesScreen() {
    const router = useRouter();

    const { favorites } = useFavorites();

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >

            {/* Back Button */}
            <Pressable
                style={styles.backButton}
                onPress={() => router.back()}
            >
                <Text style={styles.backText}>
                    ← Back
                </Text>
            </Pressable>

            {/* Page Title */}
            <Text style={styles.title}>
                My Favorites ❤️
            </Text>

            <Text style={styles.subtitle}>
                Your saved recipes are here.
            </Text>

            {/* Check whether favorites exist */}
            {favorites.length === 0 ? (

                <View style={styles.emptyContainer}>

                    <Text style={styles.emptyEmoji}>
                        💔
                    </Text>

                    <Text style={styles.emptyTitle}>
                        No Favorites Yet
                    </Text>

                    <Text style={styles.emptyText}>
                        Save your favorite recipes and they
                        will appear here.
                    </Text>

                    <Pressable
                        style={styles.exploreButton}
                        onPress={() => router.push("/")}
                    >
                        <Text style={styles.exploreButtonText}>
                            Explore Recipes
                        </Text>
                    </Pressable>

                </View>

            ) : (

                favorites.map((recipe) => (
                    <RecipeCard
                        key={recipe.id}
                        name={recipe.name}
                        rating={recipe.rating}
                        time={recipe.time}
                        description={recipe.description}
                        emoji={recipe.emoji}
                        onPress={() =>
                            router.push(`/recipes/${recipe.id}`)
                        }
                    />
                ))

            )}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },

    backButton: {
        marginBottom: 25,
    },

    backText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primary,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.primary,
    },

    subtitle: {
        fontSize: 15,
        color: colors.gray,
        marginTop: 8,
        marginBottom: 25,
    },

    emptyContainer: {
        alignItems: "center",
        marginTop: 60,
    },

    emptyEmoji: {
        fontSize: 65,
        marginBottom: 15,
    },

    emptyTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.black,
    },

    emptyText: {
        fontSize: 15,
        color: colors.gray,
        textAlign: "center",
        marginTop: 10,
        lineHeight: 23,
    },

    exploreButton: {
        backgroundColor: colors.primary,
        padding: 15,
        borderRadius: 12,
        marginTop: 25,
    },

    exploreButtonText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: "bold",
    },
});