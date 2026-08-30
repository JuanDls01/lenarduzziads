## Purpose

Provide a cohesive set of warm editorial visual assets for the insurance categories without representing generated imagery as customer proof or a photo of Romina.

## ADDED Requirements

### Requirement: Individual coverage image assets
The system SHALL provide one individually generated editorial image for each offered coverage category: Auto, Hogar, Moto, Accidentes Personales, Integral de Comercio, and Seguro de Retiro.

#### Scenario: Coverage image is displayed
- **WHEN** a visitor views a coverage tile
- **THEN** the tile displays the corresponding category image in the shared warm editorial visual language.

### Requirement: Asset provenance and truthful representation
Each generated coverage image SHALL retain its exact generation prompt as provenance, and the site SHALL NOT present generated imagery as a real client, testimonial, insurer proof, or photograph of Romina.

#### Scenario: Image provenance is reviewed
- **WHEN** a project maintainer inspects a generated coverage image
- **THEN** its generation prompt is available with the asset.

#### Scenario: Real portrait remains unavailable
- **WHEN** Romina's professional photo has not been supplied
- **THEN** the hero reserves a neutral photo area rather than substituting a generated or stock portrait as Romina.

