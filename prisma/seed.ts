import { hash } from "bcryptjs";
import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
	const adminPassword = await hash("ChangeMe123!", 10);

	await prisma.user.upsert({
		where: { email: "admin@globetrotter.app" },
		update: {
			role: UserRole.ADMIN,
			isActive: true,
		},
		create: {
			email: "admin@globetrotter.app",
			name: "Globetrotter Admin",
			passwordHash: adminPassword,
			role: UserRole.ADMIN,
			isActive: true,
			emailVerified: new Date(),
		},
	});

	const paris = await prisma.destination.upsert({
		where: { externalPlaceId: "dest_paris_fr" },
		update: {},
		create: {
			externalPlaceId: "dest_paris_fr",
			name: "Paris",
			city: "Paris",
			country: "France",
			timezone: "Europe/Paris",
			popularityScore: 90,
		},
	});

	const rome = await prisma.destination.upsert({
		where: { externalPlaceId: "dest_rome_it" },
		update: {},
		create: {
			externalPlaceId: "dest_rome_it",
			name: "Rome",
			city: "Rome",
			country: "Italy",
			timezone: "Europe/Rome",
			popularityScore: 85,
		},
	});

	const museumPass = await prisma.activityCatalog.upsert({
		where: { externalPlaceId: "act_museum_pass" },
		update: {},
		create: {
			externalPlaceId: "act_museum_pass",
			name: "Museum Day Pass",
			activityType: "Culture",
			description: "Access to major museums and galleries.",
			durationMinutes: 240,
			rating: 4.5,
			reviewCount: 120,
			provider: "SeedCatalog",
		},
	});

	const foodTour = await prisma.activityCatalog.upsert({
		where: { externalPlaceId: "act_food_tour" },
		update: {},
		create: {
			externalPlaceId: "act_food_tour",
			name: "Local Food Tour",
			activityType: "Food",
			description: "Guided tasting tour through local neighborhoods.",
			durationMinutes: 180,
			rating: 4.7,
			reviewCount: 200,
			provider: "SeedCatalog",
		},
	});

	await prisma.destinationActivity.upsert({
		where: {
			destinationId_activityId: {
				destinationId: paris.id,
				activityId: museumPass.id,
			},
		},
		update: {},
		create: {
			destinationId: paris.id,
			activityId: museumPass.id,
		},
	});

	await prisma.destinationActivity.upsert({
		where: {
			destinationId_activityId: {
				destinationId: rome.id,
				activityId: foodTour.id,
			},
		},
		update: {},
		create: {
			destinationId: rome.id,
			activityId: foodTour.id,
		},
	});
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (error) => {
		console.error(error);
		await prisma.$disconnect();
		process.exit(1);
	});
